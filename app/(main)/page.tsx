import Link from "next/link";
import {
	ArrowRight,
	TrendingUp,
	Shield,
	Truck,
	HeadphonesIcon,
} from "lucide-react";
import {Button} from "@/components/ui/button";
import {prisma} from "@/lib/prisma";
import {HeroSection} from "@/components/home/hero-section";
import {CategorySection} from "@/components/home/category-section";
import {FeaturedProducts} from "@/components/home/featured-products";
import {BannerSection} from "@/components/home/banner-section";
import {StatsSection} from "@/components/home/stats-section";
import {TestimonialsSection} from "@/components/home/testimonials-section";

export default async function HomePage() {
	// Fetch data for homepage
	const [categories, featuredProducts, banners, stats] = await Promise.all([
		prisma.category.findMany({
			where: {isActive: true, parentId: null},
			orderBy: {sortOrder: "asc"},
			take: 8,
		}),
		prisma.product.findMany({
			where: {isActive: true, isFeatured: true},
			include: {
				vendor: true,
				category: true,
			},
			orderBy: {salesCount: "desc"},
			take: 8,
		}),
		prisma.banner.findMany({
			where: {
				isActive: true,
				position: "home",
				OR: [{startDate: null}, {startDate: {lte: new Date()}}],
			},
			orderBy: {sortOrder: "asc"},
			take: 3,
		}),
		getHomeStats(),
	]);

	return (
		<div className="flex flex-col">
			{/* Hero Section */}
			<HeroSection banners={banners} />

			{/* Features Bar */}
			<section className="border-b bg-muted/30">
				<div className="container mx-auto px-4 py-8">
					<div className="grid grid-cols-1 md:grid-cols-4 gap-6">
						<FeatureCard
							icon={Truck}
							title="Free Shipping"
							description="On orders over 200 SAR"
						/>
						<FeatureCard
							icon={Shield}
							title="Secure Payment"
							description="100% secure transactions"
						/>
						<FeatureCard
							icon={HeadphonesIcon}
							title="24/7 Support"
							description="Dedicated customer service"
						/>
						<FeatureCard
							icon={TrendingUp}
							title="Best Prices"
							description="Competitive pricing guaranteed"
						/>
					</div>
				</div>
			</section>

			{/* Categories Section */}
			<CategorySection categories={categories} />

			{/* Featured Products */}
			<FeaturedProducts products={featuredProducts} />

			{/* Stats Section */}
			<StatsSection stats={stats} />

			{/* Testimonials */}
			<TestimonialsSection />

			{/* CTA Section */}
			<section className="py-20 gradient-primary">
				<div className="container mx-auto px-4 text-center text-white">
					<h2 className="text-4xl font-bold mb-4">
						Start Selling on MarketPlace Today
					</h2>
					<p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
						Join thousands of vendors and grow your business with our powerful
						multi-vendor platform. Get started in minutes!
					</p>
					<div className="flex gap-4 justify-center">
						<Link href="/register?role=vendor">
							<Button size="lg" variant="secondary" className="gap-2">
								Become a Vendor
								<ArrowRight className="w-4 h-4" />
							</Button>
						</Link>
						<Link href="/products">
							<Button
								size="lg"
								variant="outline"
								className="bg-white/10 border-white text-white hover:bg-white/20"
							>
								Browse Products
							</Button>
						</Link>
					</div>
				</div>
			</section>
		</div>
	);
}

// Helper function to get homepage stats
async function getHomeStats() {
	const [totalProducts, totalVendors, totalOrders, totalCustomers] =
		await Promise.all([
			prisma.product.count({where: {isActive: true}}),
			prisma.vendor.count({where: {isActive: true, isVerified: true}}),
			prisma.order.count(),
			prisma.user.count({where: {role: "CUSTOMER"}}),
		]);

	return {
		totalProducts,
		totalVendors,
		totalOrders,
		totalCustomers,
	};
}

// Feature Card Component
function FeatureCard({
	icon: Icon,
	title,
	description,
}: {
	icon: any;
	title: string;
	description: string;
}) {
	return (
		<div className="flex items-start gap-4">
			<div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
				<Icon className="w-6 h-6 text-primary" />
			</div>
			<div>
				<h3 className="font-semibold mb-1">{title}</h3>
				<p className="text-sm text-muted-foreground">{description}</p>
			</div>
		</div>
	);
}
