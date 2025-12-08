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
		const {productId} = body;

		// Check if already in wishlist
		const existing = await prisma.wishlist.findUnique({
			where: {
				userId_productId: {
					userId: session.user.id,
					productId,
				},
			},
		});

		if (existing) {
			// Remove from wishlist
			await prisma.wishlist.delete({
				where: {
					id: existing.id,
				},
			});
			return NextResponse.json({added: false});
		} else {
			// Add to wishlist
			await prisma.wishlist.create({
				data: {
					userId: session.user.id,
					productId,
				},
			});
			return NextResponse.json({added: true});
		}
	} catch (error) {
		console.error("Wishlist toggle error:", error);
		return NextResponse.json(
			{error: "Failed to update wishlist"},
			{status: 500}
		);
	}
}
