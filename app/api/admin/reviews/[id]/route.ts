// This file forces all API routes to be dynamic
export const dynamic = "force-dynamic";
export const revalidate = 0;

import {NextRequest, NextResponse} from "next/server";
import {prisma} from "@/lib/prisma";

export async function DELETE(
	request: NextRequest,
	{params}: {params: {id: string}}
) {
	await prisma.review.delete({
		where: {id: params.id},
	});

	return NextResponse.json({success: true});
}
