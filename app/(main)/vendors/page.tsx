import {prisma} from "@/lib/prisma";
import {PageHeader} from "@/components/shared/page-header";
import {Card, CardContent} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";
import {Star, Package, MapPin, ArrowRight} from "lucide-react";
import {Button} from "@/components/ui/button";
import Link from "next/link";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {getInitials} from "@/lib/utils";

export default async function VendorsPage() {
	const vendors = await prisma.vendor.findMany({
		where: {
			isActive: true,
		},
		include: {
			_count: {
				select: {
					products: {
						where: {
							isActive: true,
						},
					},
				},
			},
		},
		orderBy: {
			rating: "desc",
		},
	});

	return (
		<div className="container mx-auto px-4 py-8">
			<PageHeader
				title="All Vendors"
				description={`Discover ${vendors.length} trusted sellers on our marketplace`}
			/>

			<div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
				{vendors.map((vendor) => (
					<VendorCard key={vendor.id} vendor={vendor} />
				))}
			</div>

			{vendors.length === 0 && (
				<Card>
					<CardContent className="p-12 text-center">
						<p className="text-muted-foreground">No vendors found</p>
					</CardContent>
				</Card>
			)}
		</div>
	);
}

function VendorCard({vendor}: {vendor: any}) {
	return (
		<Link href={`/vendors/${vendor.storeSlug}`}>
			<Card className="card-hover h-full">
				<CardContent className="p-0">
					{/* Banner */}
					<div
						className="h-32 bg-gradient-to-r from-blue-600 to-purple-600 relative"
						style={
							vendor.banner
								? {
										backgroundImage: `url(${vendor.banner})`,
										backgroundSize: "cover",
										backgroundPosition: "center",
								  }
								: {}
						}
					>
						<div className="absolute inset-0 bg-black/20" />
					</div>

					{/* Content */}
					<div className="p-6">
						{/* Logo */}
						<div className="flex items-start gap-4 -mt-16 mb-4">
							<Avatar className="w-20 h-20 border-4 border-background">
								<AvatarImage src={vendor.logo || ""} />
								<AvatarFallback className="gradient-primary text-white text-2xl">
									{getInitials(vendor.storeName)}
								</AvatarFallback>
							</Avatar>
							{vendor.isVerified && <Badge className="mt-12">Verified</Badge>}
						</div>

						{/* Store Info */}
						<h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
							{vendor.storeName}
						</h3>

						{vendor.description && (
							<p className="text-sm text-muted-foreground mb-4 line-clamp-2">
								{vendor.description}
							</p>
						)}

						{/* Location */}
						{vendor.city && vendor.country && (
							<div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
								<MapPin className="w-4 h-4" />
								<span>
									{vendor.city}, {vendor.country}
								</span>
							</div>
						)}

						{/* Stats */}
						<div className="flex items-center justify-between text-sm">
							<div className="flex items-center gap-1">
								<Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
								<span className="font-semibold">
									{vendor.rating.toFixed(1)}
								</span>
							</div>
							<div className="flex items-center gap-1 text-muted-foreground">
								<Package className="w-4 h-4" />
								<span>{vendor._count.products} products</span>
							</div>
						</div>

						{/* Visit Store Button */}
						<Button className="w-full mt-4 gap-2" variant="outline">
							Visit Store
							<ArrowRight className="w-4 h-4" />
						</Button>
					</div>
				</CardContent>
			</Card>
		</Link>
	);
}
