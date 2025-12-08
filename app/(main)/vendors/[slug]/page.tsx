import {notFound} from "next/navigation";
import {prisma} from "@/lib/prisma";
import {Star, MapPin, Package, Calendar, Shield} from "lucide-react";
import {Card, CardContent} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";
import {Separator} from "@/components/ui/separator";
import {ProductCard} from "@/components/products/product-card";
import {formatDate} from "@/lib/utils";

interface VendorPageProps {
	params: {
		slug: string;
	};
}

export default async function VendorPage({params}: VendorPageProps) {
	const vendor = await prisma.vendor.findUnique({
		where: {storeSlug: params.slug, isActive: true},
		include: {
			products: {
				where: {isActive: true},
				include: {
					category: true,
					vendor: true,
				},
				take: 12,
				orderBy: {salesCount: "desc"},
			},
		},
	});

	if (!vendor) {
		notFound();
	}

	return (
		<div className="min-h-screen">
			{/* Store Banner */}
			<div
				className="h-64 bg-gradient-to-r from-blue-600 to-purple-600 relative"
				style={
					vendor.banner
						? {
								backgroundImage: `url(${vendor.banner})`,
								backgroundSize: "cover",
						  }
						: {}
				}
			>
				<div className="absolute inset-0 bg-black/20" />
			</div>

			<div className="container mx-auto px-4">
				{/* Store Info */}
				<div className="relative -mt-24 mb-8">
					<Card>
						<CardContent className="p-6">
							<div className="flex flex-col md:flex-row gap-6">
								{/* Store Logo */}
								<div className="flex-shrink-0">
									<div className="w-32 h-32 rounded-xl border-4 border-background bg-white overflow-hidden shadow-lg">
										{vendor.logo ? (
											<img
												src={vendor.logo}
												alt={vendor.storeName}
												className="w-full h-full object-cover"
											/>
										) : (
											<div className="w-full h-full gradient-primary flex items-center justify-center text-white text-4xl font-bold">
												{vendor.storeName[0]}
											</div>
										)}
									</div>
								</div>

								{/* Store Details */}
								<div className="flex-1">
									<div className="flex items-start justify-between mb-4">
										<div>
											<h1 className="text-3xl font-bold mb-2">
												{vendor.storeName}
											</h1>
											<div className="flex items-center gap-4 text-sm text-muted-foreground">
												{vendor.city && vendor.country && (
													<div className="flex items-center gap-1">
														<MapPin className="w-4 h-4" />
														<span>
															{vendor.city}, {vendor.country}
														</span>
													</div>
												)}
												<div className="flex items-center gap-1">
													<Calendar className="w-4 h-4" />
													<span>Since {formatDate(vendor.createdAt)}</span>
												</div>
											</div>
										</div>
										{vendor.isVerified && (
											<Badge className="gap-1">
												<Shield className="w-3 h-3" />
												Verified
											</Badge>
										)}
									</div>

									{vendor.description && (
										<p className="text-muted-foreground mb-4">
											{vendor.description}
										</p>
									)}

									{/* Store Stats */}
									<div className="flex gap-8">
										<div>
											<div className="flex items-center gap-2 mb-1">
												<Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
												<span className="text-2xl font-bold">
													{vendor.rating.toFixed(1)}
												</span>
											</div>
											<p className="text-sm text-muted-foreground">Rating</p>
										</div>
										<Separator orientation="vertical" className="h-12" />
										<div>
											<div className="flex items-center gap-2 mb-1">
												<Package className="w-5 h-5 text-blue-600" />
												<span className="text-2xl font-bold">
													{vendor.totalSales}
												</span>
											</div>
											<p className="text-sm text-muted-foreground">
												Total Sales
											</p>
										</div>
									</div>
								</div>
							</div>
						</CardContent>
					</Card>
				</div>

				{/* Products */}
				<div className="mb-12">
					<h2 className="text-2xl font-bold mb-6">Store Products</h2>
					{vendor.products.length > 0 ? (
						<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
							{vendor.products.map((product) => (
								<ProductCard key={product.id} product={product} />
							))}
						</div>
					) : (
						<Card>
							<CardContent className="p-12 text-center">
								<Package className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
								<p className="text-muted-foreground">
									This store hasn't listed any products yet
								</p>
							</CardContent>
						</Card>
					)}
				</div>
			</div>
		</div>
	);
}
