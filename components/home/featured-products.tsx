import Link from "next/link";
import {ArrowRight} from "lucide-react";
import {Button} from "@/components/ui/button";
import {ProductCard} from "@/components/products/product-card";

interface Product {
	id: string;
	name: string;
	slug: string;
	price: number;
	comparePrice: number | null;
	thumbnail: string | null;
	rating: number;
	reviewCount: number;
	vendor: {
		id: string;
		storeName: string;
	};
	category: {
		name: string;
	};
}

interface FeaturedProductsProps {
	products: Product[];
}

export function FeaturedProducts({products}: FeaturedProductsProps) {
	return (
		<section className="py-16 bg-muted/30">
			<div className="container mx-auto px-4">
				<div className="flex items-center justify-between mb-8">
					<div>
						<h2 className="text-3xl font-bold">Featured Products</h2>
						<p className="text-muted-foreground mt-2">
							Hand-picked products just for you
						</p>
					</div>
					<Link href="/products">
						<Button variant="outline" className="gap-2">
							View All
							<ArrowRight className="w-4 h-4" />
						</Button>
					</Link>
				</div>

				<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
					{products.map((product) => (
						<ProductCard key={product.id} product={product} />
					))}
				</div>
			</div>
		</section>
	);
}
