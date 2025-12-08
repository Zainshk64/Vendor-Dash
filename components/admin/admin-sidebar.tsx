"use client";

import {usePathname} from "next/navigation";
import Link from "next/link";
import {
	LayoutDashboard,
	Users,
	Store,
	Package,
	ShoppingCart,
	Wallet,
	Settings,
	BarChart3,
	Tag,
	MessageSquare,
	Shield,
	Image as ImageIcon,
} from "lucide-react";
import {cn} from "@/lib/utils";

const navigation = [
	{
		name: "Dashboard",
		href: "/admin/dashboard",
		icon: LayoutDashboard,
	},
	{
		name: "Vendors",
		href: "/admin/vendors",
		icon: Store,
	},
	{
		name: "Products",
		href: "/admin/products",
		icon: Package,
	},
	{
		name: "Orders",
		href: "/admin/orders",
		icon: ShoppingCart,
	},
	{
		name: "Customers",
		href: "/admin/customers",
		icon: Users,
	},
	{
		name: "Payouts",
		href: "/admin/payouts",
		icon: Wallet,
	},
	{
		name: "Categories",
		href: "/admin/categories",
		icon: Tag,
	},
	{
		name: "Reviews",
		href: "/admin/reviews",
		icon: MessageSquare,
	},
	{
		name: "Banners",
		href: "/admin/banners",
		icon: ImageIcon,
	},
	{
		name: "Analytics",
		href: "/admin/analytics",
		icon: BarChart3,
	},
	{
		name: "Settings",
		href: "/admin/settings",
		icon: Settings,
	},
];

export function AdminSidebar() {
	const pathname = usePathname();

	return (
		<div className="w-64 bg-card border-r flex flex-col">
			<div className="p-6 border-b">
				<Link href="/admin/dashboard" className="flex items-center gap-2">
					<div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
						<Shield className="w-5 h-5 text-white" />
					</div>
					<span className="font-bold text-lg">Admin Panel</span>
				</Link>
			</div>

			<nav className="flex-1 p-4 space-y-1 overflow-y-auto">
				{navigation.map((item) => {
					const isActive = pathname === item.href;
					return (
						<Link
							key={item.name}
							href={item.href}
							className={cn(
								"flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
								isActive
									? "bg-primary text-primary-foreground"
									: "text-muted-foreground hover:bg-muted hover:text-foreground"
							)}
						>
							<item.icon className="w-5 h-5" />
							{item.name}
						</Link>
					);
				})}
			</nav>

			<div className="p-4 border-t">
				<Link
					href="/"
					className="text-sm text-muted-foreground hover:text-foreground"
				>
					← Back to Store
				</Link>
			</div>
		</div>
	);
}
