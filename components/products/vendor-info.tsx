import Link from "next/link";
import {Store, MapPin, Star, Package, Calendar} from "lucide-react";
import {Card, CardContent} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {Badge} from "@/components/ui/badge";
import {formatDate, getInitials} from "@/lib/utils";

interface VendorInfoProps {
	vendor: any;
}

export function VendorInfo({vendor}: VendorInfoProps) {
	return (
		<Card>
			<CardContent className="p-6">
				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{/* Vendor Profile */}
					<div className="md:col-span-2 space-y-4">
						<div className="flex items-start gap-4">
							<Avatar className="w-20 h-20">
								<AvatarImage src={vendor.logo || ""} />
								<AvatarFallback className="text-2xl">
									{getInitials(vendor.storeName)}
								</AvatarFallback>
							</Avatar>
							<div className="flex-1">
								<div className="flex items-center gap-2 mb-1">
									<h3 className="text-2xl font-bold">{vendor.storeName}</h3>
									{vendor.isVerified && (
										<Badge variant="secondary" className="gap-1">
											✓ Verified
										</Badge>
									)}
								</div>
								{vendor.description && (
									<p className="text-muted-foreground">{vendor.description}</p>
								)}
							</div>
						</div>

						{/* Vendor Stats */}
						<div className="grid grid-cols-2 gap-4">
							<div className="flex items-center gap-3">
								<div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center">
									<Star className="w-5 h-5 text-yellow-600" />
								</div>
								<div>
									<p className="text-2xl font-bold">
										{vendor.rating.toFixed(1)}
									</p>
									<p className="text-sm text-muted-foreground">Store Rating</p>
								</div>
							</div>
							<div className="flex items-center gap-3">
								<div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
									<Package className="w-5 h-5 text-blue-600" />
								</div>
								<div>
									<p className="text-2xl font-bold">{vendor.totalSales}</p>
									<p className="text-sm text-muted-foreground">Total Sales</p>
								</div>
							</div>
						</div>

						{/* Additional Info */}
						<div className="space-y-2 pt-4 border-t">
							{vendor.city && vendor.country && (
								<div className="flex items-center gap-2 text-sm">
									<MapPin className="w-4 h-4 text-muted-foreground" />
									<span>
										{vendor.city}, {vendor.country}
									</span>
								</div>
							)}
							<div className="flex items-center gap-2 text-sm">
								<Calendar className="w-4 h-4 text-muted-foreground" />
								<span>Member since {formatDate(vendor.createdAt)}</span>
							</div>
						</div>
					</div>

					{/* Actions */}
					<div className="space-y-3">
						<Link href={`/vendors/${vendor.storeSlug}`} className="block">
							<Button className="w-full gap-2">
								<Store className="w-4 h-4" />
								Visit Store
							</Button>
						</Link>
						{vendor.email && (
							<Button variant="outline" className="w-full" asChild>
								<a href={`mailto:${vendor.email}`}>Contact Vendor</a>
							</Button>
						)}
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
