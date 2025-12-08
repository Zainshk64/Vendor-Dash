import {prisma} from "@/lib/prisma";
import {PageHeader} from "@/components/shared/page-header";
import {ProductCard} from "@/components/products/product-card";
import {Card, CardContent} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";
import {Flame, TrendingDown, Zap} from "lucide-react";

export default async function DealsPage() {
	// Get products with discounts (comparePrice > price)
	const deals = await prisma.product.findMany({
		where: {
			isActive: true,
			comparePrice: {
				not: null,
			},
		},
		include: {
			vendor: {
				select: {
					id: true,
					storeName: true,
				},
			},
			category: {
				select: {
					name: true,
				},
			},
		},
		orderBy: {
			salesCount: "desc",
		},
		take: 20,
	});

	// Filter deals where comparePrice > price
	const activeDeals = deals.filter(
		(product) => product.comparePrice && product.comparePrice > product.price
	);

	// Featured deal (highest discount)
	const featuredDeal = activeDeals.reduce((best, current) => {
		const currentDiscount =
			((current.comparePrice! - current.price) / current.comparePrice!) * 100;
		const bestDiscount = best
			? ((best.comparePrice! - best.price) / best.comparePrice!) * 100
			: 0;
		return currentDiscount > bestDiscount ? current : best;
	}, null as any);

	return (
		<div className="container mx-auto px-4 py-8">
			<PageHeader
				title={
					<div className="flex items-center gap-3">
						<Flame className="w-8 h-8 text-orange-500" />
						<span>Hot Deals</span>
					</div>
				}
				description="Limited time offers - Save up to 50% on selected items"
			/>

			{/* Featured Deal */}
			{featuredDeal && (
				<Card className="mt-8 bg-gradient-to-r from-orange-500 to-red-500 text-white border-0">
					<CardContent className="p-8">
						<div className="flex items-center gap-3 mb-4">
							<Zap className="w-6 h-6 animate-pulse" />
							<Badge className="bg-white text-orange-600 hover:bg-white">
								Deal of the Day
							</Badge>
						</div>
						<div className="grid md:grid-cols-2 gap-6 items-center">
							<div>
								<h2 className="text-3xl font-bold mb-2">{featuredDeal.name}</h2>
								<p className="text-white/90 mb-4">
									{featuredDeal.shortDescription}
								</p>
								<div className="flex items-baseline gap-3 mb-4">
									<span className="text-4xl font-bold">
										{featuredDeal.price.toFixed(2)} SAR
									</span>
									<span className="text-xl line-through text-white/60">
										{featuredDeal.comparePrice?.toFixed(2)} SAR
									</span>
									<Badge className="bg-yellow-400 text-black hover:bg-yellow-400">
										{Math.round(
											((featuredDeal.comparePrice! - featuredDeal.price) /
												featuredDeal.comparePrice!) *
												100
										)}
										% OFF
									</Badge>
								</div>
								<a href={`/products/${featuredDeal.slug}`}>
									<button className="bg-white text-orange-600 px-6 py-3 rounded-lg font-semibold hover:bg-orange-50 transition">
										Get This Deal →
									</button>
								</a>
							</div>
							<div className="relative">
								<img
									src={
										featuredDeal.thumbnail ||
										"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop"
									}
									alt={featuredDeal.name}
									className="rounded-lg shadow-2xl"
								/>
							</div>
						</div>
					</CardContent>
				</Card>
			)}

			{/* All Deals */}
			<div className="mt-12">
				<div className="flex items-center gap-2 mb-6">
					<TrendingDown className="w-6 h-6 text-primary" />
					<h2 className="text-2xl font-bold">All Deals</h2>
				</div>

				{activeDeals.length > 0 ? (
					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
						{activeDeals.map((product) => (
							<ProductCard key={product.id} product={product} />
						))}
					</div>
				) : (
					<Card>
						<CardContent className="p-12 text-center">
							<Flame className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
							<p className="text-muted-foreground">
								No deals available at the moment
							</p>
							<p className="text-sm text-muted-foreground mt-2">
								Check back soon for amazing offers!
							</p>
						</CardContent>
					</Card>
				)}
			</div>

			{/* Deal Categories */}
			<div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
				<Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
					<CardContent className="p-6">
						<h3 className="text-xl font-bold mb-2">Electronics</h3>
						<p className="text-white/80 mb-4">Up to 40% off</p>
						<a href="/categories/electronics">
							<button className="bg-white text-blue-600 px-4 py-2 rounded font-semibold text-sm hover:bg-blue-50 transition">
								Shop Now
							</button>
						</a>
					</CardContent>
				</Card>

				<Card className="bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0">
					<CardContent className="p-6">
						<h3 className="text-xl font-bold mb-2">Fashion</h3>
						<p className="text-white/80 mb-4">Up to 50% off</p>
						<a href="/categories/fashion">
							<button className="bg-white text-purple-600 px-4 py-2 rounded font-semibold text-sm hover:bg-purple-50 transition">
								Shop Now
							</button>
						</a>
					</CardContent>
				</Card>

				<Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
					<CardContent className="p-6">
						<h3 className="text-xl font-bold mb-2">Home & Living</h3>
						<p className="text-white/80 mb-4">Up to 35% off</p>
						<a href="/categories/home-living">
							<button className="bg-white text-green-600 px-4 py-2 rounded font-semibold text-sm hover:bg-green-50 transition">
								Shop Now
							</button>
						</a>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
