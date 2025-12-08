// This file forces all API routes to be dynamic
export const dynamic = "force-dynamic";
export const revalidate = 0;

import {NextRequest, NextResponse} from "next/server";
import {getServerSession} from "next-auth";
import {authOptions} from "@/lib/auth";
import {prisma} from "@/lib/prisma";

export async function PUT(request: NextRequest) {
	try {
		const session = await getServerSession(authOptions);

		if (!session) {
			return NextResponse.json({error: "Unauthorized"}, {status: 401});
		}

		const body = await request.json();
		const {itemId, quantity} = body;

		if (quantity < 1) {
			return NextResponse.json(
				{error: "Quantity must be at least 1"},
				{status: 400}
			);
		}

		// Verify item belongs to user's cart
		const cartItem = await prisma.cartItem.findFirst({
			where: {
				id: itemId,
				cart: {userId: session.user.id},
			},
			include: {
				product: true,
			},
		});

		if (!cartItem) {
			return NextResponse.json({error: "Item not found"}, {status: 404});
		}

		if (cartItem.product.quantity < quantity) {
			return NextResponse.json({error: "Insufficient stock"}, {status: 400});
		}

		await prisma.cartItem.update({
			where: {id: itemId},
			data: {quantity},
		});

		return NextResponse.json({success: true});
	} catch (error) {
		console.error("Update cart error:", error);
		return NextResponse.json({error: "Failed to update cart"}, {status: 500});
	}
}
