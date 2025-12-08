// This file forces all API routes to be dynamic
export const dynamic = "force-dynamic";
export const revalidate = 0;

import {NextRequest, NextResponse} from "next/server";
import {getServerSession} from "next-auth";
import {authOptions} from "@/lib/auth";
import {prisma} from "@/lib/prisma";
import {z} from "zod";

const addressSchema = z.object({
	name: z.string().min(2, "Name is required"),
	phone: z.string().min(10, "Valid phone number required"),
	street: z.string().min(5, "Street address is required"),
	city: z.string().min(2, "City is required"),
	state: z.string().optional(),
	country: z.string().min(2, "Country is required"),
	postalCode: z.string().min(4, "Postal code is required"),
	isDefault: z.boolean().optional(),
});

export async function POST(req: NextRequest) {
	try {
		const session = await getServerSession(authOptions);

		if (!session?.user?.id) {
			return NextResponse.json({error: "Unauthorized"}, {status: 401});
		}

		const body = await req.json();
		const validatedData = addressSchema.parse(body);

		// Simulate network delay for realistic demo
		await new Promise((resolve) => setTimeout(resolve, 600));

		// If this is set as default, unset other default addresses
		if (validatedData.isDefault) {
			await prisma.address.updateMany({
				where: {
					userId: session.user.id,
					isDefault: true,
				},
				data: {
					isDefault: false,
				},
			});
		}

		// Check if this is the first address, make it default
		const addressCount = await prisma.address.count({
			where: {userId: session.user.id},
		});

		const address = await prisma.address.create({
			data: {
				...validatedData,
				userId: session.user.id,
				isDefault: validatedData.isDefault ?? addressCount === 0,
			},
		});

		return NextResponse.json({
			success: true,
			address,
		});
	} catch (error) {
		if (error instanceof z.ZodError) {
			return NextResponse.json(
				{error: "Validation error", details: error.errors},
				{status: 400}
			);
		}

		console.error("Address creation error:", error);
		return NextResponse.json(
			{error: "Failed to create address"},
			{status: 500}
		);
	}
}

export async function GET(req: NextRequest) {
	try {
		const session = await getServerSession(authOptions);

		if (!session?.user?.id) {
			return NextResponse.json({error: "Unauthorized"}, {status: 401});
		}

		const addresses = await prisma.address.findMany({
			where: {userId: session.user.id},
			orderBy: [{isDefault: "desc"}, {createdAt: "desc"}],
		});

		return NextResponse.json({addresses});
	} catch (error) {
		console.error("Fetch addresses error:", error);
		return NextResponse.json(
			{error: "Failed to fetch addresses"},
			{status: 500}
		);
	}
}
