"use client";

import {useSession, signOut} from "next-auth/react";
import Link from "next/link";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {Button} from "@/components/ui/button";
import {
	User,
	Settings,
	Package,
	LogOut,
	Store,
	LayoutDashboard,
	ShoppingBag,
} from "lucide-react";
import {getInitials} from "@/lib/utils";

export function UserMenu() {
	const {data: session} = useSession();

	if (!session) {
		return (
			<div className="flex items-center gap-2">
				<Link href="/login">
					<Button variant="ghost">Sign in</Button>
				</Link>
				<Link href="/register">
					<Button>Get Started</Button>
				</Link>
			</div>
		);
	}

	const user = session.user;
	const isVendor = user.role === "VENDOR";
	const isAdmin = user.role === "ADMIN";

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="ghost" className="relative h-10 w-10 rounded-full">
					<Avatar className="h-10 w-10">
						<AvatarImage src={user.avatar || ""} alt={user.name} />
						<AvatarFallback className="gradient-primary text-white">
							{getInitials(user.name)}
						</AvatarFallback>
					</Avatar>
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent className="w-56" align="end" forceMount>
				<DropdownMenuLabel className="font-normal">
					<div className="flex flex-col space-y-1">
						<p className="text-sm font-medium leading-none">{user.name}</p>
						<p className="text-xs leading-none text-muted-foreground">
							{user.email}
						</p>
					</div>
				</DropdownMenuLabel>
				<DropdownMenuSeparator />

				{isAdmin && (
					<DropdownMenuItem asChild>
						<Link href="/admin/dashboard" className="cursor-pointer">
							<LayoutDashboard className="mr-2 h-4 w-4" />
							Admin Dashboard
						</Link>
					</DropdownMenuItem>
				)}

				{isVendor && (
					<DropdownMenuItem asChild>
						<Link href="/vendor/dashboard" className="cursor-pointer">
							<Store className="mr-2 h-4 w-4" />
							Vendor Dashboard
						</Link>
					</DropdownMenuItem>
				)}

				<DropdownMenuItem asChild>
					<Link href="/customer/orders" className="cursor-pointer">
						<Package className="mr-2 h-4 w-4" />
						My Orders
					</Link>
				</DropdownMenuItem>

				<DropdownMenuItem asChild>
					<Link href="/customer/dashboard" className="cursor-pointer">
						<User className="mr-2 h-4 w-4" />
						My Account
					</Link>
				</DropdownMenuItem>

				<DropdownMenuItem asChild>
					<Link href="/customer/settings" className="cursor-pointer">
						<Settings className="mr-2 h-4 w-4" />
						Settings
					</Link>
				</DropdownMenuItem>

				<DropdownMenuSeparator />

				<DropdownMenuItem
					className="cursor-pointer text-destructive focus:text-destructive"
					onClick={() => signOut({callbackUrl: "/"})}
				>
					<LogOut className="mr-2 h-4 w-4" />
					Sign out
				</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
