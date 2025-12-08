import {NextAuthOptions} from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import {PrismaAdapter} from "@auth/prisma-adapter";
import bcrypt from "bcryptjs";
import {prisma} from "./prisma";

export const authOptions: NextAuthOptions = {
	adapter: PrismaAdapter(prisma) as any,
	providers: [
		CredentialsProvider({
			name: "credentials",
			credentials: {
				email: {label: "Email", type: "email"},
				password: {label: "Password", type: "password"},
			},
			async authorize(credentials) {
				if (!credentials?.email || !credentials?.password) {
					throw new Error("Invalid credentials");
				}

				const user = await prisma.user.findUnique({
					where: {email: credentials.email},
					include: {vendor: true},
				});

				if (!user || !user.password) {
					throw new Error("Invalid credentials");
				}

				const isPasswordValid = await bcrypt.compare(
					credentials.password,
					user.password
				);

				if (!isPasswordValid) {
					throw new Error("Invalid credentials");
				}

				return {
					id: user.id,
					email: user.email,
					name: user.name,
					role: user.role,
					avatar: user.avatar,
					vendorId: user.vendor?.id || null,
				};
			},
		}),
	],
	session: {
		strategy: "jwt",
		maxAge: 30 * 24 * 60 * 60, // 30 days
	},
	callbacks: {
		async jwt({token, user, trigger, session}) {
			if (user) {
				token.id = user.id;
				token.role = user.role;
				token.vendorId = user.vendorId;
			}
			if (trigger === "update" && session) {
				token.name = session.name;
				token.avatar = session.avatar;
			}
			return token;
		},
		async session({session, token}) {
			if (session.user) {
				session.user.id = token.id as string;
				session.user.role = token.role as string;
				session.user.vendorId = token.vendorId as string | null;
			}
			return session;
		},
	},
	pages: {
		signIn: "/login",
		error: "/login",
	},
	secret: process.env.NEXTAUTH_SECRET,
};
