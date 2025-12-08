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

		if (!session || session.user.role !== "VENDOR") {
			return NextResponse.json({error: "Unauthorized"}, {status: 401});
		}

		const vendor = await prisma.vendor.findUnique({
			where: {userId: session.user.id},
		});

		if (!vendor) {
			return NextResponse.json({error: "Vendor not found"}, {status: 404});
		}

		const {amount} = await request.json();

		if (!amount || amount <= 0) {
			return NextResponse.json({error: "Invalid amount"}, {status: 400});
		}

		if (amount > vendor.walletBalance) {
			return NextResponse.json({error: "Insufficient balance"}, {status: 400});
		}

		const payoutRequest = await prisma.payoutRequest.create({
			data: {
				vendorId: vendor.id,
				amount,
				status: "PENDING",
			},
		});

		return NextResponse.json({success: true, payoutRequest});
	} catch (error) {
		console.error("Payout request error:", error);
		return NextResponse.json(
			{error: "Failed to create payout request"},
			{status: 500}
		);
	}
}
