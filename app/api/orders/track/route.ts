export const dynamic = "force-dynamic";

import {NextRequest, NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";

export async function GET(request: NextRequest) {
	try {
		const {searchParams} = new URL(request.url);
		const orderNumber = searchParams.get("number");

		if (!orderNumber) {
			return NextResponse.json({error: "Order number required"}, {status: 400});
		}

		const order = await prisma.order.findUnique({
			where: {orderNumber},
			include: {
				shipping: true,
				items: {
					include: {
						product: true,
					},
				},
				address: true,
			},
		});

		if (!order) {
			return NextResponse.json({error: "Order not found"}, {status: 404});
		}

		return NextResponse.json({order});
	} catch (error) {
		console.error("Track order error:", error);
		return NextResponse.json({error: "Failed to track order"}, {status: 500});
	}
}
