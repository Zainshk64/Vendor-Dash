// This file forces all API routes to be dynamic
export const dynamic = "force-dynamic";
export const revalidate = 0;

import {NextRequest, NextResponse} from "next/server";
import {getServerSession} from "next-auth";
import {authOptions} from "@/lib/auth";
import {prisma} from "@/lib/prisma";

export async function DELETE(request: NextRequest) {
	try {
		const session = await getServerSession(authOptions);

		if (!session) {
			return NextResponse.json({error: "Unauthorized"}, {status: 401});
		}

		const body = await request.json();
		const {itemId} = body;

		// Verify item belongs to user's cart
		const cartItem = await prisma.cartItem.findFirst({
			where: {
				id: itemId,
				cart: {userId: session.user.id},
			},
		});

		if (!cartItem) {
			return NextResponse.json({error: "Item not found"}, {status: 404});
		}

		await prisma.cartItem.delete({
			where: {id: itemId},
		});

		return NextResponse.json({success: true});
	} catch (error) {
		console.error("Remove from cart error:", error);
		return NextResponse.json({error: "Failed to remove item"}, {status: 500});
	}
}
