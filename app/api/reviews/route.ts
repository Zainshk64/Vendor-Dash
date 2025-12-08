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
		const {productId, rating, title, comment} = body;

		// Validate input
		if (!productId || !rating || rating < 1 || rating > 5) {
			return NextResponse.json({error: "Invalid input"}, {status: 400});
		}

		// Check if user already reviewed this product
		const existingReview = await prisma.review.findUnique({
			where: {
				userId_productId: {
					userId: session.user.id,
					productId,
				},
			},
		});

		if (existingReview) {
			return NextResponse.json(
				{error: "You have already reviewed this product"},
				{status: 400}
			);
		}

		// Create review
		const review = await prisma.review.create({
			data: {
				userId: session.user.id,
				productId,
				rating,
				title,
				comment,
				isApproved: false, // Requires admin approval
			},
		});

		// Update product rating
		const reviews = await prisma.review.findMany({
			where: {productId, isApproved: true},
		});

		const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0);
		const averageRating = reviews.length > 0 ? totalRating / reviews.length : 0;

		await prisma.product.update({
			where: {id: productId},
			data: {
				rating: averageRating,
				reviewCount: reviews.length,
			},
		});

		return NextResponse.json({
			success: true,
			review,
		});
	} catch (error) {
		console.error("Review creation error:", error);
		return NextResponse.json({error: "Failed to create review"}, {status: 500});
	}
}
