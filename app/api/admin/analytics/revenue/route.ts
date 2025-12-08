// This file forces all API routes to be dynamic
export const dynamic = "force-dynamic";
export const revalidate = 0;

import {NextRequest, NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";
import {subDays, format} from "date-fns";

export async function GET(request: NextRequest) {
	try {
		// Get revenue data for last 30 days
		const last30Days = Array.from({length: 30}, (_, i) => {
			const date = subDays(new Date(), 29 - i);
			return {
				date: format(date, "MMM dd"),
				fullDate: format(date, "yyyy-MM-dd"),
			};
		});

		const revenueData = await Promise.all(
			last30Days.map(async (day) => {
				const startDate = new Date(day.fullDate);
				const endDate = new Date(day.fullDate);
				endDate.setHours(23, 59, 59, 999);

				const revenue = await prisma.orderItem.aggregate({
					where: {
						createdAt: {
							gte: startDate,
							lte: endDate,
						},
						order: {
							paymentStatus: "COMPLETED",
						},
					},
					_sum: {
						commission: true,
					},
				});

				return {
					date: day.date,
					revenue: revenue._sum.commission || 0,
				};
			})
		);

		return NextResponse.json({data: revenueData});
	} catch (error) {
		console.error("Analytics error:", error);
		return NextResponse.json(
			{error: "Failed to fetch analytics"},
			{status: 500}
		);
	}
}
