// This file forces all API routes to be dynamic
export const dynamic = "force-dynamic";
export const revalidate = 0;

import {NextRequest, NextResponse} from "next/server";
import bcrypt from "bcryptjs";
import {prisma} from "@/lib/prisma";
import {generateSlug} from "@/lib/utils";

export async function POST(request: NextRequest) {
	try {
		const body = await request.json();
		const {name, email, password, role, storeName} = body;

		// Validate required fields
		if (!name || !email || !password) {
			return NextResponse.json(
				{error: "Missing required fields"},
				{status: 400}
			);
		}

		// Check if user already exists
		const existingUser = await prisma.user.findUnique({
			where: {email},
		});

		if (existingUser) {
			return NextResponse.json(
				{error: "Email already registered"},
				{status: 400}
			);
		}

		// Hash password
		const hashedPassword = await bcrypt.hash(password, 12);

		// Create user
		const user = await prisma.user.create({
			data: {
				name,
				email,
				password: hashedPassword,
				role: role || "CUSTOMER",
			},
		});

		// If vendor, create vendor profile
		if (role === "VENDOR" && storeName) {
			const storeSlug = generateSlug(storeName);

			// Check if slug exists and make it unique
			let uniqueSlug = storeSlug;
			let counter = 1;
			while (await prisma.vendor.findUnique({where: {storeSlug: uniqueSlug}})) {
				uniqueSlug = `${storeSlug}-${counter}`;
				counter++;
			}

			await prisma.vendor.create({
				data: {
					userId: user.id,
					storeName,
					storeSlug: uniqueSlug,
					email: email,
				},
			});
		}

		// Remove password from response
		const {password: _, ...userWithoutPassword} = user;

		return NextResponse.json({
			success: true,
			user: userWithoutPassword,
		});
	} catch (error) {
		console.error("Registration error:", error);
		return NextResponse.json({error: "Registration failed"}, {status: 500});
	}
}
