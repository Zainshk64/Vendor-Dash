// This file forces all API routes to be dynamic
export const dynamic = "force-dynamic";
export const revalidate = 0;

import {NextRequest, NextResponse} from "next/server";
import {getServerSession} from "next-auth";
import {authOptions} from "@/lib/auth";
import {prisma} from "@/lib/prisma";

export async function POST(request: NextRequest) {
	try {
		const session = await getServerSession(authOptions);

		if (!session) {
			return NextResponse.json({error: "Unauthorized"}, {status: 401});
		}

		const body = await request.json();
		const {productId, quantity = 1, variantId} = body;

		// Validate product
		const product = await prisma.product.findUnique({
			where: {id: productId, isActive: true},
		});

		if (!product) {
			return NextResponse.json({error: "Product not found"}, {status: 404});
		}

		if (product.quantity < quantity) {
			return NextResponse.json({error: "Insufficient stock"}, {status: 400});
		}

		// Get or create cart
		let cart = await prisma.cart.findUnique({
			where: {userId: session.user.id},
		});

		if (!cart) {
			cart = await prisma.cart.create({
				data: {userId: session.user.id},
			});
		}

		// Check if item already in cart
		const existingItem = await prisma.cartItem.findFirst({
			where: {
				cartId: cart.id,
				productId,
				variantId: variantId || null,
			},
		});

		if (existingItem) {
			// Update quantity
			const newQuantity = existingItem.quantity + quantity;
			if (product.quantity < newQuantity) {
				return NextResponse.json({error: "Insufficient stock"}, {status: 400});
			}

			await prisma.cartItem.update({
				where: {id: existingItem.id},
				data: {quantity: newQuantity},
			});
		} else {
			// Add new item
			await prisma.cartItem.create({
				data: {
					cartId: cart.id,
					productId,
					quantity,
					variantId,
				},
			});
		}

		return NextResponse.json({success: true});
	} catch (error) {
		console.error("Add to cart error:", error);
		return NextResponse.json({error: "Failed to add to cart"}, {status: 500});
	}
}
