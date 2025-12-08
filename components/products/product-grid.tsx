"use client";

import {ProductCard} from "@/components/products/product-card";
import {EmptyState} from "@/components/shared/empty-state";
import {Package} from "lucide-react";
import {useRouter, useSearchParams} from "next/navigation";
import {Button} from "@/components/ui/button";
import {
	ChevronLeft,
	ChevronRight,
	ChevronsLeft,
	ChevronsRight,
} from "lucide-react";

interface ProductGridProps {
	products: any[];
	currentPage: number;
	totalPages: number;
}

export function ProductGrid({
	products,
	currentPage,
	totalPages,
}: ProductGridProps) {
	const router = useRouter();
	const searchParams = useSearchParams();

	const handlePageChange = (page: number) => {
		const params = new URLSearchParams(searchParams.toString());
		params.set("page", page.toString());
		router.push(`?${params.toString()}`);
	};

	if (products.length === 0) {
		return (
			<EmptyState
				icon={Package}
				title="No products found"
				description="Try adjusting your filters or search terms"
				action={{
					label: "Clear Filters",
					onClick: () => router.push("/products"),
				}}
			/>
		);
	}

	return (
		<div className="space-y-6">
			{/* Product Grid */}
			<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
				{products.map((product) => (
					<ProductCard key={product.id} product={product} />
				))}
			</div>

			{/* Pagination */}
			{totalPages > 1 && (
				<div className="flex items-center justify-center gap-2 mt-8">
					<Button
						variant="outline"
						size="icon"
						onClick={() => handlePageChange(1)}
						disabled={currentPage === 1}
					>
						<ChevronsLeft className="h-4 w-4" />
					</Button>
					<Button
						variant="outline"
						size="icon"
						onClick={() => handlePageChange(currentPage - 1)}
						disabled={currentPage === 1}
					>
						<ChevronLeft className="h-4 w-4" />
					</Button>

					<div className="flex items-center gap-1">
						{Array.from({length: Math.min(5, totalPages)}, (_, i) => {
							let pageNumber;
							if (totalPages <= 5) {
								pageNumber = i + 1;
							} else if (currentPage <= 3) {
								pageNumber = i + 1;
							} else if (currentPage >= totalPages - 2) {
								pageNumber = totalPages - 4 + i;
							} else {
								pageNumber = currentPage - 2 + i;
							}

							return (
								<Button
									key={i}
									variant={currentPage === pageNumber ? "default" : "outline"}
									size="icon"
									onClick={() => handlePageChange(pageNumber)}
								>
									{pageNumber}
								</Button>
							);
						})}
					</div>

					<Button
						variant="outline"
						size="icon"
						onClick={() => handlePageChange(currentPage + 1)}
						disabled={currentPage === totalPages}
					>
						<ChevronRight className="h-4 w-4" />
					</Button>
					<Button
						variant="outline"
						size="icon"
						onClick={() => handlePageChange(totalPages)}
						disabled={currentPage === totalPages}
					>
						<ChevronsRight className="h-4 w-4" />
					</Button>
				</div>
			)}
		</div>
	);
}
