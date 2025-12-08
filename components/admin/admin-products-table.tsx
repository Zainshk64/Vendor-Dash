"use client";

import {useRouter} from "next/navigation";
import Link from "next/link";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import {Card, CardContent} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Badge} from "@/components/ui/badge";
import {Eye, ToggleLeft, ToggleRight} from "lucide-react";
import {formatPrice} from "@/lib/utils";
import {useToast} from "@/components/ui/use-toast";

export function AdminProductsTable({products}: {products: any[]}) {
	const router = useRouter();
	const {toast} = useToast();

	const toggleProductStatus = async (
		productId: string,
		currentStatus: boolean
	) => {
		try {
			const response = await fetch(`/api/admin/products/${productId}/toggle`, {
				method: "PUT",
				headers: {"Content-Type": "application/json"},
				body: JSON.stringify({isActive: !currentStatus}),
			});

			if (response.ok) {
				toast({
					title: "Status updated",
					description: `Product ${
						!currentStatus ? "activated" : "deactivated"
					}`,
				});
				router.refresh();
			}
		} catch (error) {
			toast({
				variant: "destructive",
				title: "Error",
				description: "Failed to update product",
			});
		}
	};

	return (
		<Card>
			<CardContent className="p-0">
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Product</TableHead>
							<TableHead>Vendor</TableHead>
							<TableHead>Category</TableHead>
							<TableHead>Price</TableHead>
							<TableHead>Stock</TableHead>
							<TableHead>Sales</TableHead>
							<TableHead>Status</TableHead>
							<TableHead className="w-[100px]">Actions</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{products.map((product) => (
							<TableRow key={product.id}>
								<TableCell>
									<div className="flex items-center gap-3">
										<img
											src={
												product.thumbnail ||
												"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop"
											}
											alt={product.name}
											className="w-12 h-12 object-cover rounded"
										/>
										<div>
											<p className="font-medium">{product.name}</p>
											<p className="text-sm text-muted-foreground">
												SKU: {product.sku || "N/A"}
											</p>
										</div>
									</div>
								</TableCell>
								<TableCell>{product.vendor.storeName}</TableCell>
								<TableCell>{product.category.name}</TableCell>
								<TableCell className="font-semibold">
									{formatPrice(product.price)}
								</TableCell>
								<TableCell>
									<Badge
										variant={product.quantity > 0 ? "default" : "destructive"}
									>
										{product.quantity} units
									</Badge>
								</TableCell>
								<TableCell>{product.salesCount}</TableCell>
								<TableCell>
									<Badge variant={product.isActive ? "default" : "secondary"}>
										{product.isActive ? "Active" : "Inactive"}
									</Badge>
								</TableCell>
								<TableCell>
									<div className="flex items-center gap-1">
										<Link href={`/products/${product.slug}`}>
											<Button variant="ghost" size="icon">
												<Eye className="w-4 h-4" />
											</Button>
										</Link>
										<Button
											variant="ghost"
											size="icon"
											onClick={() =>
												toggleProductStatus(product.id, product.isActive)
											}
										>
											{product.isActive ? (
												<ToggleRight className="w-4 h-4 text-green-600" />
											) : (
												<ToggleLeft className="w-4 h-4 text-gray-400" />
											)}
										</Button>
									</div>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</CardContent>
		</Card>
	);
}
