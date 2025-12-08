import {Suspense} from "react";
import {prisma} from "@/lib/prisma";
import {ProductGrid} from "@/components/products/product-grid";
import {ProductFilters} from "@/components/products/product-filters";
import {ProductSort} from "@/components/products/product-sort";
import {LoadingSpinner} from "@/components/shared/loading-spinner";
import {PageHeader} from "@/components/shared/page-header";

interface ProductsPageProps {
	searchParams: {
		search?: string;
		category?: string;
		minPrice?: string;
		maxPrice?: string;
		rating?: string;
		sort?: string;
		page?: string;
	};
}

export default async function ProductsPage({searchParams}: ProductsPageProps) {
	const page = parseInt(searchParams.page || "1");
	const limit = 12;
	const skip = (page - 1) * limit;

	// Build filter conditions
	const where: any = {
		isActive: true,
	};

	if (searchParams.search) {
		where.OR = [
			{name: {contains: searchParams.search, mode: "insensitive"}},
			{description: {contains: searchParams.search, mode: "insensitive"}},
		];
	}

	if (searchParams.category) {
		where.category = {
			slug: searchParams.category,
		};
	}

	if (searchParams.minPrice || searchParams.maxPrice) {
		where.price = {};
		if (searchParams.minPrice) {
			where.price.gte = parseFloat(searchParams.minPrice);
		}
		if (searchParams.maxPrice) {
			where.price.lte = parseFloat(searchParams.maxPrice);
		}
	}

	if (searchParams.rating) {
		where.rating = {
			gte: parseFloat(searchParams.rating),
		};
	}

	// Build sort options
	let orderBy: any = {createdAt: "desc"};
	switch (searchParams.sort) {
		case "price-asc":
			orderBy = {price: "asc"};
			break;
		case "price-desc":
			orderBy = {price: "desc"};
			break;
		case "rating":
			orderBy = {rating: "desc"};
			break;
		case "popular":
			orderBy = {salesCount: "desc"};
			break;
		case "newest":
			orderBy = {createdAt: "desc"};
			break;
	}

	// Fetch products and total count
	const [products, totalCount, categories] = await Promise.all([
		prisma.product.findMany({
			where,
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
			orderBy,
			skip,
			take: limit,
		}),
		prisma.product.count({where}),
		prisma.category.findMany({
			where: {isActive: true},
			orderBy: {name: "asc"},
		}),
	]);

	const totalPages = Math.ceil(totalCount / limit);

	return (
		<div className="container mx-auto px-4 py-8">
			<PageHeader
				title="Products"
				description={`Browse our collection of ${totalCount.toLocaleString()} products`}
			/>

			<div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mt-6">
				{/* Filters Sidebar */}
				<aside className="lg:col-span-1">
					<ProductFilters
						categories={categories}
						currentFilters={{
							category: searchParams.category,
							minPrice: searchParams.minPrice,
							maxPrice: searchParams.maxPrice,
							rating: searchParams.rating,
						}}
					/>
				</aside>

				{/* Products Grid */}
				<div className="lg:col-span-3">
					{/* Sort and Count */}
					<div className="flex items-center justify-between mb-6">
						<p className="text-sm text-muted-foreground">
							Showing {skip + 1}-{Math.min(skip + limit, totalCount)} of{" "}
							{totalCount} products
						</p>
						<ProductSort currentSort={searchParams.sort} />
					</div>

					{/* Products */}
					<Suspense fallback={<LoadingSpinner />}>
						<ProductGrid
							products={products}
							currentPage={page}
							totalPages={totalPages}
						/>
					</Suspense>
				</div>
			</div>
		</div>
	);
}
