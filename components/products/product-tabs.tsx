"use client";

import {Tabs, TabsContent, TabsList, TabsTrigger} from "@/components/ui/tabs";
import {Card, CardContent} from "@/components/ui/card";
import {ProductReviews} from "@/components/products/product-reviews";
import {VendorInfo} from "@/components/products/vendor-info";

interface ProductTabsProps {
	product: any;
	reviews: any[];
}

export function ProductTabs({product, reviews}: ProductTabsProps) {
	return (
		<div className="mt-12">
			<Tabs defaultValue="description" className="w-full">
				<TabsList className="grid w-full grid-cols-3">
					<TabsTrigger value="description">Description</TabsTrigger>
					<TabsTrigger value="reviews">
						Reviews ({product.reviewCount})
					</TabsTrigger>
					<TabsTrigger value="vendor">Vendor Info</TabsTrigger>
				</TabsList>

				<TabsContent value="description" className="mt-6">
					<Card>
						<CardContent className="pt-6">
							{product.description ? (
								<div className="prose max-w-none">
									<p className="whitespace-pre-line">{product.description}</p>
								</div>
							) : (
								<p className="text-muted-foreground">
									No description available for this product.
								</p>
							)}

							{/* Specifications */}
							{(product.sku || product.weight || product.dimensions) && (
								<div className="mt-6">
									<h3 className="font-semibold mb-4">Specifications</h3>
									<div className="grid grid-cols-2 gap-4">
										{product.sku && (
											<div>
												<span className="text-sm text-muted-foreground">
													SKU:
												</span>
												<p className="font-medium">{product.sku}</p>
											</div>
										)}
										{product.weight && (
											<div>
												<span className="text-sm text-muted-foreground">
													Weight:
												</span>
												<p className="font-medium">{product.weight} kg</p>
											</div>
										)}
										{(product.length || product.width || product.height) && (
											<div>
												<span className="text-sm text-muted-foreground">
													Dimensions:
												</span>
												<p className="font-medium">
													{product.length} × {product.width} × {product.height}{" "}
													cm
												</p>
											</div>
										)}
									</div>
								</div>
							)}
						</CardContent>
					</Card>
				</TabsContent>

				<TabsContent value="reviews" className="mt-6">
					<ProductReviews
						productId={product.id}
						reviews={reviews}
						averageRating={product.rating}
						totalReviews={product.reviewCount}
					/>
				</TabsContent>

				<TabsContent value="vendor" className="mt-6">
					<VendorInfo vendor={product.vendor} />
				</TabsContent>
			</Tabs>
		</div>
	);
}
