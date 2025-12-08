import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {Badge} from "@/components/ui/badge";
import {formatPrice, getInitials} from "@/lib/utils";
import {Star} from "lucide-react";

interface TopVendorsProps {
	vendors: any[];
}

export function TopVendors({vendors}: TopVendorsProps) {
	return (
		<Card>
			<CardHeader>
				<CardTitle>Top Performing Vendors</CardTitle>
			</CardHeader>
			<CardContent>
				<div className="space-y-4">
					{vendors.map((vendor, index) => (
						<div key={vendor.id} className="flex items-center gap-4">
							<div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
								<span className="text-sm font-bold text-primary">
									#{index + 1}
								</span>
							</div>
							<Avatar>
								<AvatarImage src={vendor.logo || ""} />
								<AvatarFallback>{getInitials(vendor.storeName)}</AvatarFallback>
							</Avatar>
							<div className="flex-1 min-w-0">
								<p className="font-medium truncate">{vendor.storeName}</p>
								<div className="flex items-center gap-2 text-sm text-muted-foreground">
									<Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
									<span>{vendor.rating.toFixed(1)}</span>
									<span>•</span>
									<span>{vendor.totalSales} sales</span>
								</div>
							</div>
							{vendor.isVerified && <Badge variant="secondary">Verified</Badge>}
						</div>
					))}
				</div>
			</CardContent>
		</Card>
	);
}
