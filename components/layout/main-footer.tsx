import Link from "next/link";
import {ShoppingBag, Facebook, Twitter, Instagram, Youtube} from "lucide-react";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";

const footerLinks = {
	company: [
		{name: "About Us", href: "/about"},
		{name: "Careers", href: "/careers"},
		{name: "Press", href: "/press"},
		{name: "Blog", href: "/blog"},
	],
	support: [
		{name: "Help Center", href: "/help"},
		{name: "Contact Us", href: "/contact"},
		{name: "Track Order", href: "/track-order"},
		{name: "Returns", href: "/returns"},
	],
	vendors: [
		{name: "Become a Vendor", href: "/register?role=vendor"},
		{name: "Vendor Dashboard", href: "/vendor/dashboard"},
		{name: "Vendor Guidelines", href: "/vendor-guidelines"},
		{name: "Pricing", href: "/pricing"},
	],
	legal: [
		{name: "Privacy Policy", href: "/privacy"},
		{name: "Terms of Service", href: "/terms"},
		{name: "Cookie Policy", href: "/cookies"},
		{name: "Sitemap", href: "/sitemap"},
	],
};

export function MainFooter() {
	return (
		<footer className="border-t bg-muted/30">
			<div className="container mx-auto px-4 py-12">
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
					{/* Brand & Newsletter */}
					<div className="lg:col-span-2">
						<Link href="/" className="flex items-center gap-2 mb-4">
							<div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
								<ShoppingBag className="w-5 h-5 text-white" />
							</div>
							<span className="text-xl font-bold">MarketPlace</span>
						</Link>
						<p className="text-sm text-muted-foreground mb-4">
							Your trusted multi-vendor marketplace. Discover amazing products
							from verified sellers worldwide.
						</p>
						<div className="space-y-2">
							<p className="text-sm font-medium">Subscribe to our newsletter</p>
							<form className="flex gap-2">
								<Input type="email" placeholder="Enter your email" />
								<Button type="submit">Subscribe</Button>
							</form>
						</div>
					</div>

					{/* Links */}
					<div>
						<h3 className="font-semibold mb-4">Company</h3>
						<ul className="space-y-2">
							{footerLinks.company.map((link) => (
								<li key={link.name}>
									<Link
										href={link.href}
										className="text-sm text-muted-foreground hover:text-foreground transition-colors"
									>
										{link.name}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h3 className="font-semibold mb-4">Support</h3>
						<ul className="space-y-2">
							{footerLinks.support.map((link) => (
								<li key={link.name}>
									<Link
										href={link.href}
										className="text-sm text-muted-foreground hover:text-foreground transition-colors"
									>
										{link.name}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h3 className="font-semibold mb-4">For Vendors</h3>
						<ul className="space-y-2">
							{footerLinks.vendors.map((link) => (
								<li key={link.name}>
									<Link
										href={link.href}
										className="text-sm text-muted-foreground hover:text-foreground transition-colors"
									>
										{link.name}
									</Link>
								</li>
							))}
						</ul>
					</div>

					<div>
						<h3 className="font-semibold mb-4">Legal</h3>
						<ul className="space-y-2">
							{footerLinks.legal.map((link) => (
								<li key={link.name}>
									<Link
										href={link.href}
										className="text-sm text-muted-foreground hover:text-foreground transition-colors"
									>
										{link.name}
									</Link>
								</li>
							))}
						</ul>
					</div>
				</div>

				{/* Bottom Bar */}
				<div className="mt-12 pt-8 border-t">
					<div className="flex flex-col md:flex-row items-center justify-between gap-4">
						<p className="text-sm text-muted-foreground">
							© 2024 MarketPlace. All rights reserved.
						</p>
						<div className="flex items-center gap-4">
							<Link
								href="https://facebook.com"
								target="_blank"
								className="text-muted-foreground hover:text-foreground transition-colors"
							>
								<Facebook className="w-5 h-5" />
							</Link>
							<Link
								href="https://twitter.com"
								target="_blank"
								className="text-muted-foreground hover:text-foreground transition-colors"
							>
								<Twitter className="w-5 h-5" />
							</Link>
							<Link
								href="https://instagram.com"
								target="_blank"
								className="text-muted-foreground hover:text-foreground transition-colors"
							>
								<Instagram className="w-5 h-5" />
							</Link>
							<Link
								href="https://youtube.com"
								target="_blank"
								className="text-muted-foreground hover:text-foreground transition-colors"
							>
								<Youtube className="w-5 h-5" />
							</Link>
						</div>
					</div>
				</div>
			</div>
		</footer>
	);
}
