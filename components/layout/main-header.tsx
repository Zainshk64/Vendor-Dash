"use client";

import {useState, useEffect} from "react";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useSession} from "next-auth/react";
import {ShoppingBag, Search, ShoppingCart, Heart, Menu, X} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {UserMenu} from "@/components/layout/user-menu";
import {cn} from "@/lib/utils";

const navigation = [
	{name: "🚀 Demo Hub", href: "/demo"}, // ADD THIS
	{name: "Home", href: "/"},
	{name: "Products", href: "/products"},
	{name: "Categories", href: "/categories"},
	{name: "Vendors", href: "/vendors"},
	{name: "Deals", href: "/deals"},
];

export function MainHeader() {
	const pathname = usePathname();
	const {data: session} = useSession();
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
	const [searchQuery, setSearchQuery] = useState("");
	const [cartCount, setCartCount] = useState(0);

	// Fetch cart count
	useEffect(() => {
		if (session?.user) {
			fetchCartCount();
		}
	}, [session]);

	useEffect(() => {
		if (session?.user) {
			fetchCartCount();

			// Listen for cart updates
			const handleCartUpdate = () => fetchCartCount();
			window.addEventListener("cartUpdated", handleCartUpdate);

			return () => {
				window.removeEventListener("cartUpdated", handleCartUpdate);
			};
		}
	}, [session]);

	const fetchCartCount = async () => {
		try {
			const response = await fetch("/api/cart/count");
			if (response.ok) {
				const data = await response.json();
				setCartCount(data.count || 0);
			}
		} catch (error) {
			console.error("Failed to fetch cart count:", error);
		}
	};

	const handleSearch = (e: React.FormEvent) => {
		e.preventDefault();
		if (searchQuery.trim()) {
			window.location.href = `/products?search=${encodeURIComponent(
				searchQuery
			)}`;
		}
	};

	return (
		<header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
			{/* Top Bar */}
			<div className="bg-primary text-primary-foreground">
				<div className="container mx-auto px-4 py-2">
					<div className="flex items-center justify-between text-sm">
						<p>Free shipping on orders over 200 SAR</p>
						<div className="flex items-center gap-4">
							<Link href="/track-order" className="hover:underline">
								Track Order
							</Link>
							<Link href="/help" className="hover:underline">
								Help & Support
							</Link>
						</div>
					</div>
				</div>
			</div>

			{/* Main Header */}
			<div className="container mx-auto px-4">
				<div className="flex h-16 items-center justify-between gap-4">
					{/* Logo */}
					<Link href="/" className="flex items-center gap-2">
						<div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
							<ShoppingBag className="w-5 h-5 text-white" />
						</div>
						<span className="text-xl font-bold hidden sm:inline">
							MarketPlace
						</span>
					</Link>

					{/* Search Bar */}
					<form
						onSubmit={handleSearch}
						className="flex-1 max-w-xl hidden md:block"
					>
						<div className="relative">
							<Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
							<Input
								type="search"
								placeholder="Search products..."
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								className="pl-9"
							/>
						</div>
					</form>

					{/* Actions */}
					<div className="flex items-center gap-2">
						<Link href="/wishlist">
							<Button variant="ghost" size="icon" className="relative">
								<Heart className="h-5 w-5" />
								<span className="sr-only">Wishlist</span>
							</Button>
						</Link>
						<Link href="/cart">
							<Button variant="ghost" size="icon" className="relative">
								<ShoppingCart className="h-5 w-5" />
								{cartCount > 0 && (
									<span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center">
										{cartCount}
									</span>
								)}
								<span className="sr-only">Cart</span>
							</Button>
						</Link>
						<UserMenu />
						<Button
							variant="ghost"
							size="icon"
							className="md:hidden"
							onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
						>
							{mobileMenuOpen ? (
								<X className="h-5 w-5" />
							) : (
								<Menu className="h-5 w-5" />
							)}
						</Button>
					</div>
				</div>

				{/* Navigation */}
				<nav className="hidden md:flex items-center gap-6 border-t py-3">
					{navigation.map((item) => (
						<Link
							key={item.name}
							href={item.href}
							className={cn(
								"text-sm font-medium transition-colors hover:text-primary",
								pathname === item.href
									? "text-primary"
									: "text-muted-foreground"
							)}
						>
							{item.name}
						</Link>
					))}
				</nav>
			</div>

			{/* Mobile Menu */}
			{mobileMenuOpen && (
				<div className="md:hidden border-t">
					<div className="container mx-auto px-4 py-4 space-y-4">
						{/* Mobile Search */}
						<form onSubmit={handleSearch}>
							<div className="relative">
								<Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
								<Input
									type="search"
									placeholder="Search products..."
									value={searchQuery}
									onChange={(e) => setSearchQuery(e.target.value)}
									className="pl-9"
								/>
							</div>
						</form>

						{/* Mobile Navigation */}
						<nav className="flex flex-col gap-2">
							{navigation.map((item) => (
								<Link
									key={item.name}
									href={item.href}
									className={cn(
										"px-4 py-2 rounded-md text-sm font-medium transition-colors",
										pathname === item.href
											? "bg-primary text-primary-foreground"
											: "hover:bg-muted"
									)}
									onClick={() => setMobileMenuOpen(false)}
								>
									{item.name}
								</Link>
							))}
						</nav>
					</div>
				</div>
			)}
		</header>
	);
}
