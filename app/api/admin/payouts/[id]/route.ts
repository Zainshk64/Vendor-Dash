// This file forces all API routes to be dynamic
export const dynamic = "force-dynamic";
export const revalidate = 0;

import {NextRequest, NextResponse} from "next/server";
import {getServerSession} from "next-auth";
import {authOptions} from "@/lib/auth";
import {prisma} from "@/lib/prisma";

export async function PUT(
	request: NextRequest,
	{params}: {params: {id: string}}
) {
	try {
		const session = await getServerSession(authOptions);

		if (!session || session.user.role !== "ADMIN") {
			return NextResponse.json({error: "Unauthorized"}, {status: 401});
		}

		const body = await request.json();
		const {status, adminNote} = body;

		const payout = await prisma.payoutRequest.findUnique({
			where: {id: params.id},
			include: {vendor: true},
		});

		if (!payout) {
			return NextResponse.json({error: "Payout not found"}, {status: 404});
		}

		if (payout.status !== "PENDING") {
			return NextResponse.json(
				{error: "Payout already processed"},
				{status: 400}
			);
		}

		// Update payout request
		const updatedPayout = await prisma.payoutRequest.update({
			where: {id: params.id},
			data: {
				status,
				adminNote,
				processedAt: new Date(),
			},
		});

		// If approved, deduct from vendor wallet
		if (status === "APPROVED") {
			await prisma.vendor.update({
				where: {id: payout.vendorId},
				data: {
					walletBalance: {
						decrement: payout.amount,
					},
				},
			});
		}

		return NextResponse.json({success: true, payout: updatedPayout});
	} catch (error) {
		console.error("Process payout error:", error);
		return NextResponse.json(
			{error: "Failed to process payout"},
			{status: 500}
		);
	}
}
