// This file forces all API routes to be dynamic
export const dynamic = "force-dynamic";
export const revalidate = 0;

import {NextRequest, NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();
		const {code, subtotal} = body;

		const coupon = await prisma.coupon.findUnique({
			where: {code: code.toUpperCase()},
		});

		if (!coupon || !coupon.isActive) {
			return NextResponse.json({error: "Invalid coupon code"}, {status: 400});
		}

		// Check date validity
		const now = new Date();
		if (coupon.startDate && now < coupon.startDate) {
			return NextResponse.json({error: "Coupon not yet valid"}, {status: 400});
		}

		if (coupon.endDate && now > coupon.endDate) {
			return NextResponse.json({error: "Coupon has expired"}, {status: 400});
		}

		// Check minimum purchase
		if (coupon.minPurchase && subtotal < coupon.minPurchase) {
			return NextResponse.json(
				{
					error: `Minimum purchase of ${coupon.minPurchase} SAR required`,
				},
				{status: 400}
			);
		}

		// Check usage limit
		if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
			return NextResponse.json(
				{error: "Coupon usage limit reached"},
				{status: 400}
			);
		}

		// Calculate discount
		let discount = 0;
		if (coupon.discountType === "percentage") {
			discount = (subtotal * coupon.discountValue) / 100;
			if (coupon.maxDiscount) {
				discount = Math.min(discount, coupon.maxDiscount);
			}
		} else {
			discount = coupon.discountValue;
		}

		return NextResponse.json({
			success: true,
			discount,
			couponId: coupon.id,
		});
	} catch (error) {
		console.error("Apply coupon error:", error);
		return NextResponse.json({error: "Failed to apply coupon"}, {status: 500});
	}
}
