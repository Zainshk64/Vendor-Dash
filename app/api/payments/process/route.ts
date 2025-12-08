// This file forces all API routes to be dynamic
export const dynamic = "force-dynamic";
export const revalidate = 0;

import {NextRequest, NextResponse} from "next/server";
import {getServerSession} from "next-auth";
import {authOptions} from "@/lib/auth";
import {prisma} from "@/lib/prisma";
import {z} from "zod";

const processPaymentSchema = z.object({
	orderId: z.string(),
	paymentMethod: z.string(),
	amount: z.number(),
});

// Simulated payment processing
async function simulatePaymentProcessing(
	paymentMethod: string,
	amount: number,
	orderNumber: string
): Promise<{
	success: boolean;
	transactionId: string;
	message: string;
}> {
	// Simulate payment gateway processing time
	const delay = 1200 + Math.random() * 1800; // 1.2-3 seconds
	await new Promise((resolve) => setTimeout(resolve, delay));

	// Generate realistic transaction ID based on payment method
	let transactionId: string;
	const timestamp = Date.now();
	const random = Math.random().toString(36).substring(2, 10).toUpperCase();

	switch (paymentMethod) {
		case "stc_pay":
			transactionId = `STC${timestamp}${random}`;
			break;
		case "mada":
			transactionId = `MADA${timestamp}${random}`;
			break;
		case "visa":
		case "mastercard":
			transactionId = `CARD${timestamp}${random}`;
			break;
		case "apple_pay":
			transactionId = `APPLE${timestamp}${random}`;
			break;
		case "cod":
			transactionId = `COD${timestamp}`;
			break;
		default:
			transactionId = `PAY${timestamp}${random}`;
	}

	// 98% success rate for demo realism
	const shouldSucceed = Math.random() > 0.02;

	return {
		success: shouldSucceed,
		transactionId,
		message: shouldSucceed
			? "Payment processed successfully"
			: "Payment gateway error - please try again",
	};
}

export async function POST(req: NextRequest) {
	try {
		const session = await getServerSession(authOptions);

		if (!session?.user?.id) {
			return NextResponse.json({error: "Unauthorized"}, {status: 401});
		}

		const body = await req.json();
		const validatedData = processPaymentSchema.parse(body);

		// Verify order belongs to user
		const order = await prisma.order.findFirst({
			where: {
				id: validatedData.orderId,
				userId: session.user.id,
			},
			include: {
				items: {
					include: {
						vendor: true,
					},
				},
			},
		});

		if (!order) {
			return NextResponse.json({error: "Order not found"}, {status: 404});
		}

		if (order.paymentStatus === "COMPLETED") {
			return NextResponse.json({error: "Order already paid"}, {status: 400});
		}

		// Simulate payment processing
		const paymentResult = await simulatePaymentProcessing(
			validatedData.paymentMethod,
			validatedData.amount,
			order.orderNumber
		);

		if (paymentResult.success) {
			// Create transaction record
			await prisma.transaction.create({
				data: {
					orderId: order.id,
					amount: validatedData.amount,
					currency: "SAR",
					paymentMethod: validatedData.paymentMethod,
					paymentGateway:
						validatedData.paymentMethod === "cod" ? "cash" : "demo_gateway",
					gatewayTransactionId: paymentResult.transactionId,
					status: "COMPLETED",
					metadata: {
						demo: true,
						processedAt: new Date().toISOString(),
						message: paymentResult.message,
					},
				},
			});

			// Update order status
			await prisma.order.update({
				where: {id: order.id},
				data: {
					paymentStatus: "COMPLETED",
					status: "CONFIRMED",
					paymentId: paymentResult.transactionId,
					transactionRef: paymentResult.transactionId,
				},
			});

			// Update vendor wallets
			for (const item of order.items) {
				await prisma.vendor.update({
					where: {id: item.vendorId},
					data: {
						walletBalance: {
							increment: item.vendorEarning,
						},
						totalSales: {
							increment: 1,
						},
					},
				});
			}

			// Update product sales count
			for (const item of order.items) {
				await prisma.product.update({
					where: {id: item.productId},
					data: {
						salesCount: {
							increment: item.quantity,
						},
					},
				});
			}

			console.log(`[DEMO] Payment SUCCESS:`, {
				orderNumber: order.orderNumber,
				transactionId: paymentResult.transactionId,
				method: validatedData.paymentMethod,
				amount: validatedData.amount,
			});
		} else {
			// Create failed transaction record
			await prisma.transaction.create({
				data: {
					orderId: order.id,
					amount: validatedData.amount,
					currency: "SAR",
					paymentMethod: validatedData.paymentMethod,
					paymentGateway: "demo_gateway",
					gatewayTransactionId: paymentResult.transactionId,
					status: "FAILED",
					metadata: {
						demo: true,
						error: paymentResult.message,
						processedAt: new Date().toISOString(),
					},
				},
			});

			console.log(`[DEMO] Payment FAILED:`, {
				orderNumber: order.orderNumber,
				transactionId: paymentResult.transactionId,
				method: validatedData.paymentMethod,
			});
		}

		return NextResponse.json({
			success: paymentResult.success,
			transactionId: paymentResult.transactionId,
			message: paymentResult.message,
		});
	} catch (error) {
		if (error instanceof z.ZodError) {
			return NextResponse.json(
				{error: "Validation error", details: error.errors},
				{status: 400}
			);
		}

		console.error("Payment processing error:", error);
		return NextResponse.json(
			{error: "Failed to process payment"},
			{status: 500}
		);
	}
}
