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
