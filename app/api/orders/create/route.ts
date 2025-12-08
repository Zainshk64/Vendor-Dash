// This file forces all API routes to be dynamic
export const dynamic = "force-dynamic";
export const revalidate = 0;

import {NextRequest, NextResponse} from "next/server";
import {getServerSession} from "next-auth";
import {authOptions} from "@/lib/auth";
import {prisma} from "@/lib/prisma";
import {z} from "zod";

const createOrderSchema = z.object({
	addressId: z.string(),
	paymentMethod: z.string(),
	notes: z.string().optional(),
	subtotal: z.number(),
	shipping: z.number(),
	tax: z.number(),
	total: z.number(),
});

// Generate unique order number
function generateOrderNumber(): string {
	const date = new Date();
	const year = date.getFullYear().toString().slice(-2);
	const month = (date.getMonth() + 1).toString().padStart(2, "0");
	const day = date.getDate().toString().padStart(2, "0");
	const random = Math.floor(Math.random() * 100000)
		.toString()
		.padStart(5, "0");

	return `ORD${year}${month}${day}${random}`;
}

// Calculate commission based on vendor's rate
function calculateCommission(
	vendorCommissionRate: number,
	itemTotal: number
): number {
	return (itemTotal * vendorCommissionRate) / 100;
}

export async function POST(req: NextRequest) {
	try {
		const session = await getServerSession(authOptions);

		if (!session?.user?.id) {
			return NextResponse.json({error: "Unauthorized"}, {status: 401});
		}

		const body = await req.json();
		const validatedData = createOrderSchema.parse(body);

		// Simulate processing delay for demo
		await new Promise((resolve) => setTimeout(resolve, 1000));

		// Verify address belongs to user
		const address = await prisma.address.findFirst({
			where: {
				id: validatedData.addressId,
				userId: session.user.id,
			},
		});

		if (!address) {
			return NextResponse.json({error: "Invalid address"}, {status: 400});
		}

		// Get user's cart
		const cart = await prisma.cart.findUnique({
			where: {userId: session.user.id},
			include: {
				items: {
					include: {
						product: {
							include: {
								vendor: true,
							},
						},
					},
				},
			},
		});

		if (!cart || cart.items.length === 0) {
			return NextResponse.json({error: "Cart is empty"}, {status: 400});
		}

		// Check stock availability
		for (const item of cart.items) {
			if (item.product.quantity < item.quantity) {
				return NextResponse.json(
					{error: `Insufficient stock for ${item.product.name}`},
					{status: 400}
				);
			}
		}

		// Generate unique order number
		let orderNumber = generateOrderNumber();
		let attempts = 0;

		// Ensure uniqueness
		while (attempts < 5) {
			const existing = await prisma.order.findUnique({
				where: {orderNumber},
			});

			if (!existing) break;
			orderNumber = generateOrderNumber();
			attempts++;
		}

		// Create order with items
		const order = await prisma.order.create({
			data: {
				orderNumber,
				userId: session.user.id,
				addressId: validatedData.addressId,
				subtotal: validatedData.subtotal,
				shippingCost: validatedData.shipping,
				tax: validatedData.tax,
				total: validatedData.total,
				paymentMethod: validatedData.paymentMethod,
				notes: validatedData.notes,
				status: "PENDING",
				paymentStatus: "PENDING",
				items: {
					create: cart.items.map((item) => {
						const itemTotal = item.product.price * item.quantity;
						const commission = calculateCommission(
							item.product.vendor.commissionRate,
							itemTotal
						);
						const vendorEarning = itemTotal - commission;

						return {
							productId: item.productId,
							vendorId: item.product.vendorId,
							variantId: item.variantId,
							name: item.product.name,
							price: item.product.price,
							quantity: item.quantity,
							total: itemTotal,
							commission,
							vendorEarning,
						};
					}),
				},
			},
			include: {
				items: true,
				address: true,
			},
		});

		// Update product quantities
		for (const item of cart.items) {
			await prisma.product.update({
				where: {id: item.productId},
				data: {
					quantity: {
						decrement: item.quantity,
					},
				},
			});
		}

		// Clear cart
		await prisma.cartItem.deleteMany({
			where: {cartId: cart.id},
		});

		console.log(`[DEMO] Order created: ${order.orderNumber}`);

		return NextResponse.json({
			success: true,
			order,
		});
	} catch (error) {
		if (error instanceof z.ZodError) {
			return NextResponse.json(
				{error: "Validation error", details: error.errors},
				{status: 400}
			);
		}

		console.error("Order creation error:", error);
		return NextResponse.json({error: "Failed to create order"}, {status: 500});
	}
}
