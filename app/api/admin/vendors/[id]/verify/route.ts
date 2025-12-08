// This file forces all API routes to be dynamic
export const dynamic = "force-dynamic";
export const revalidate = 0;

import {NextRequest, NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";

export async function PUT(
	request: NextRequest,
	{params}: {params: {id: string}}
) {
	const {isVerified} = await request.json();

	const vendor = await prisma.vendor.update({
		where: {id: params.id},
		data: {isVerified},
	});

	return NextResponse.json({success: true, vendor});
}
