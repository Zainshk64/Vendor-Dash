import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Badge} from "@/components/ui/badge";
import Link from "next/link";
import {
	ShoppingBag,
	Users,
	Store,
	CreditCard,
	Truck,
	Wallet,
	BarChart3,
	Settings,
	Package,
	Tag,
	Shield,
	Rocket,
} from "lucide-react";

export default function DemoPage() {
	return (
		<div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12">
			<div className="container mx-auto px-4">
				{/* Header */}
				<div className="text-center mb-12">
					<div className="inline-flex items-center justify-center w-20 h-20 rounded-full gradient-primary mb-6">
						<Rocket className="w-10 h-10 text-white" />
					</div>
					<h1 className="text-5xl font-bold mb-4">🎉 Hackathon Demo Hub</h1>
					<p className="text-xl text-muted-foreground max-w-2xl mx-auto">
						Quick access to all features, integrations, and demo accounts.
						Everything you need for the perfect presentation!
					</p>
				</div>

				{/* Demo Credentials */}
				<Card className="mb-8 border-2 border-primary">
					<CardHeader className="bg-primary/5">
						<CardTitle className="flex items-center gap-2">
							<Shield className="w-5 h-5" />
							Demo Login Credentials
						</CardTitle>
					</CardHeader>
					<CardContent className="pt-6">
						<div className="grid md:grid-cols-3 gap-4">
							<CredentialCard
								role="Admin"
								email="admin@demo.com"
								password="password123"
								color="red"
								link="/login"
							/>
							<CredentialCard
								role="Vendor"
								email="vendor1@demo.com"
								password="password123"
								color="blue"
								link="/login"
							/>
							<CredentialCard
								role="Customer"
								email="customer1@demo.com"
								password="password123"
								color="green"
								link="/login"
							/>
						</div>
					</CardContent>
				</Card>

				{/* Feature Sections */}
				<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
					{/* Customer Features */}
					<FeatureSection
						title="Customer Features"
						icon={ShoppingBag}
						color="blue"
						features={[
							{name: "Browse Products", link: "/products"},
							{name: "View Categories", link: "/categories"},
							{name: "Hot Deals", link: "/deals"},
							{name: "All Vendors", link: "/vendors"},
							{name: "Shopping Cart", link: "/cart"},
							{name: "Wishlist", link: "/wishlist"},
							{name: "Track Order", link: "/track-order"},
						]}
					/>

					{/* Vendor Features */}
					<FeatureSection
						title="Vendor Dashboard"
						icon={Store}
						color="purple"
						features={[
							{name: "Dashboard Overview", link: "/vendor/dashboard"},
							{name: "Product Management", link: "/vendor/products"},
							{name: "Order Management", link: "/vendor/orders"},
							{
								name: "💰 Wallet & Payouts",
								link: "/vendor/wallet",
								highlight: true,
							},
							{name: "Sales Analytics", link: "/vendor/analytics"},
							{name: "Store Settings", link: "/vendor/store-settings"},
						]}
					/>

					{/* Admin Features */}
					<FeatureSection
						title="Admin Panel"
						icon={Settings}
						color="red"
						features={[
							{name: "Platform Dashboard", link: "/admin/dashboard"},
							{name: "Vendor Management", link: "/admin/vendors"},
							{
								name: "💸 Payout Approvals",
								link: "/admin/payouts",
								highlight: true,
							},
							{name: "Order Management", link: "/admin/orders"},
							{name: "Customer Management", link: "/admin/customers"},
							{name: "Platform Analytics", link: "/admin/analytics"},
						]}
					/>

					{/* Payment Integration */}
					<IntegrationCard
						title="💳 Payment Integration"
						icon={CreditCard}
						status="Demo Mode Active"
						features={[
							"✅ STC Pay (Sandbox)",
							"✅ Mada (Sandbox)",
							"📝 Visa/MC (Placeholder)",
							"📝 Apple Pay (Phase 2)",
							"📝 Tabby (Phase 2)",
						]}
						testLink="/products"
						testLabel="Test Checkout Flow"
					/>

					{/* Shipping Integration */}
					<IntegrationCard
						title="📦 Shipping Integration"
						icon={Truck}
						status="J&T Express Demo"
						features={[
							"✅ Auto-rate calculation",
							"✅ Order tracking",
							"✅ Shipment timeline",
							"✅ Demo tracking numbers",
							"📝 DHL (Phase 2)",
						]}
						testLink="/track-order"
						testLabel="Test Order Tracking"
					/>

					{/* Marketing Tools */}
					<IntegrationCard
						title="🎯 Marketing Tools"
						icon={Tag}
						status="Fully Configured"
						features={[
							"✅ Coupon System",
							"✅ Meta Pixel Ready",
							"✅ Google Analytics",
							"✅ SEO Optimized",
							"✅ Product Reviews",
						]}
						testLink="/deals"
						testLabel="View Active Deals"
					/>
				</div>

				{/* Demo Coupons */}
				<Card className="mt-8 bg-gradient-to-r from-orange-500 to-red-500 text-white border-0">
					<CardHeader>
						<CardTitle className="flex items-center gap-2 text-white">
							<Tag className="w-5 h-5" />
							Active Demo Coupons
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="grid md:grid-cols-3 gap-4">
							<CouponCard
								code="WELCOME10"
								discount="10% off"
								min="100 SAR minimum"
							/>
							<CouponCard
								code="SAVE50"
								discount="50 SAR off"
								min="500 SAR minimum"
							/>
							<CouponCard
								code="FASHION20"
								discount="20% off"
								min="200 SAR minimum"
							/>
						</div>
					</CardContent>
				</Card>

				{/* Quick Test Flow */}
				<Card className="mt-8 border-2 border-green-500">
					<CardHeader className="bg-green-50">
						<CardTitle className="flex items-center gap-2">
							<Rocket className="w-5 h-5 text-green-600" />
							Quick Demo Flow (5 Minutes)
						</CardTitle>
					</CardHeader>
					<CardContent className="pt-6">
						<ol className="space-y-3">
							<li className="flex items-start gap-3">
								<span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-600 font-bold flex-shrink-0">
									1
								</span>
								<div>
									<strong>Browse & Shop:</strong> Visit{" "}
									<Link
										href="/products"
										className="text-primary hover:underline"
									>
										products
									</Link>
									, add items to cart, apply coupon{" "}
									<code className="bg-muted px-2 py-1 rounded">WELCOME10</code>
								</div>
							</li>
							<li className="flex items-start gap-3">
								<span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-600 font-bold flex-shrink-0">
									2
								</span>
								<div>
									<strong>Checkout:</strong> Complete purchase with STC Pay
									(demo), get order number
								</div>
							</li>
							<li className="flex items-start gap-3">
								<span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-600 font-bold flex-shrink-0">
									3
								</span>
								<div>
									<strong>Track Order:</strong> Visit{" "}
									<Link
										href="/track-order"
										className="text-primary hover:underline"
									>
										tracking page
									</Link>
									, enter order number
								</div>
							</li>
							<li className="flex items-start gap-3">
								<span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-600 font-bold flex-shrink-0">
									4
								</span>
								<div>
									<strong>Vendor Dashboard:</strong> Login as vendor, view
									sales, request payout at{" "}
									<Link
										href="/vendor/wallet"
										className="text-primary hover:underline"
									>
										wallet
									</Link>
								</div>
							</li>
							<li className="flex items-start gap-3">
								<span className="flex items-center justify-center w-8 h-8 rounded-full bg-green-100 text-green-600 font-bold flex-shrink-0">
									5
								</span>
								<div>
									<strong>Admin Panel:</strong> Login as admin, approve payout
									at{" "}
									<Link
										href="/admin/payouts"
										className="text-primary hover:underline"
									>
										payouts
									</Link>
								</div>
							</li>
						</ol>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}

function CredentialCard({
	role,
	email,
	password,
	color,
	link,
}: {
	role: string;
	email: string;
	password: string;
	color: string;
	link: string;
}) {
	const colorMap: any = {
		red: "from-red-500 to-red-600",
		blue: "from-blue-500 to-blue-600",
		green: "from-green-500 to-green-600",
	};

	return (
		<div
			className={`bg-gradient-to-br ${colorMap[color]} text-white rounded-lg p-4`}
		>
			<h3 className="font-bold text-lg mb-2">{role}</h3>
			<div className="space-y-1 text-sm mb-3">
				<p className="font-mono">{email}</p>
				<p className="font-mono">{password}</p>
			</div>
			<Link href={link}>
				<Button variant="secondary" size="sm" className="w-full">
					Login as {role}
				</Button>
			</Link>
		</div>
	);
}

function FeatureSection({
	title,
	icon: Icon,
	color,
	features,
}: {
	title: string;
	icon: any;
	color: string;
	features: Array<{name: string; link: string; highlight?: boolean}>;
}) {
	const colorMap: any = {
		blue: "text-blue-600 bg-blue-100",
		purple: "text-purple-600 bg-purple-100",
		red: "text-red-600 bg-red-100",
	};

	return (
		<Card>
			<CardHeader>
				<CardTitle className="flex items-center gap-2">
					<div
						className={`w-10 h-10 rounded-lg ${colorMap[color]} flex items-center justify-center`}
					>
						<Icon className="w-5 h-5" />
					</div>
					{title}
				</CardTitle>
			</CardHeader>
			<CardContent>
				<ul className="space-y-2">
					{features.map((feature, i) => (
						<li key={i}>
							<Link
								href={feature.link}
								className={`block p-2 rounded hover:bg-muted transition-colors ${
									feature.highlight
										? "bg-yellow-50 border border-yellow-200"
										: ""
								}`}
							>
								{feature.name}
							</Link>
						</li>
					))}
				</ul>
			</CardContent>
		</Card>
	);
}

function IntegrationCard({
	title,
	icon: Icon,
	status,
	features,
	testLink,
	testLabel,
}: {
	title: string;
	icon: any;
	status: string;
	features: string[];
	testLink: string;
	testLabel: string;
}) {
	return (
		<Card className="border-2 border-primary/20">
			<CardHeader>
				<div className="flex items-center justify-between mb-2">
					<CardTitle className="flex items-center gap-2 text-lg">
						<Icon className="w-5 h-5" />
						{title}
					</CardTitle>
					<Badge variant="secondary">{status}</Badge>
				</div>
			</CardHeader>
			<CardContent>
				<ul className="space-y-2 mb-4">
					{features.map((feature, i) => (
						<li key={i} className="text-sm">
							{feature}
						</li>
					))}
				</ul>
				<Link href={testLink}>
					<Button className="w-full" size="sm">
						{testLabel}
					</Button>
				</Link>
			</CardContent>
		</Card>
	);
}

function CouponCard({
	code,
	discount,
	min,
}: {
	code: string;
	discount: string;
	min: string;
}) {
	return (
		<div className="bg-white/10 backdrop-blur rounded-lg p-4 border border-white/20">
			<div className="font-mono text-2xl font-bold mb-2">{code}</div>
			<div className="text-white/90">{discount}</div>
			<div className="text-xs text-white/70 mt-1">{min}</div>
		</div>
	);
}
