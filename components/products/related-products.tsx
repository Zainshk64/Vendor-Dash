import Link from "next/link";
import {ArrowRight} from "lucide-react";
import {Button} from "@/components/ui/button";
import {ProductCard} from "@/components/products/product-card";

interface RelatedProductsProps {
	products: any[];
}

export function RelatedProducts({products}: RelatedProductsProps) {
	return (
		<section className="mt-16">
			<div className="flex items-center justify-between mb-6">
				<h2 className="text-2xl font-bold">You May Also Like</h2>
				<Link href="/products">
					<Button variant="outline" className="gap-2">
						View All
						<ArrowRight className="w-4 h-4" />
					</Button>
				</Link>
			</div>

			<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
				{products.map((product) => (
					<ProductCard key={product.id} product={product} />
				))}
			</div>
		</section>
	);
}
