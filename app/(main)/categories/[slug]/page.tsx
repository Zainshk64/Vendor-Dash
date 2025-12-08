import {notFound} from "next/navigation";
import {prisma} from "@/lib/prisma";
import {PageHeader} from "@/components/shared/page-header";
import {ProductGrid} from "@/components/products/product-grid";
import {ProductSort} from "@/components/products/product-sort";

interface CategoryPageProps {
	params: {
		slug: string;
	};
	searchParams: {
		sort?: string;
		page?: string;
	};
}

export async function generateMetadata({params}: CategoryPageProps) {
	const category = await prisma.category.findUnique({
		where: {slug: params.slug},
	});

	if (!category) {
		return {
			title: "Category Not Found",
		};
	}

	return {
		title: `${category.name} - MarketPlace`,
		description: category.description || `Browse ${category.name} products`,
	};
}

export default async function CategoryPage({
	params,
	searchParams,
}: CategoryPageProps) {
	const category = await prisma.category.findUnique({
		where: {slug: params.slug, isActive: true},
	});

	if (!category) {
		notFound();
	}

	const page = parseInt(searchParams.page || "1");
	const limit = 12;
	const skip = (page - 1) * limit;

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
	}

	const [products, totalCount] = await Promise.all([
		prisma.product.findMany({
			where: {
				categoryId: category.id,
				isActive: true,
			},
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
		prisma.product.count({
			where: {
				categoryId: category.id,
				isActive: true,
			},
		}),
	]);

	const totalPages = Math.ceil(totalCount / limit);

	return (
		<div className="container mx-auto px-4 py-8">
			<PageHeader
				title={category.name}
				description={
					category.description ||
					`Browse our collection of ${totalCount} ${category.name.toLowerCase()} products`
				}
			/>

			<div className="mt-8">
				{/* Sort and Count */}
				<div className="flex items-center justify-between mb-6">
					<p className="text-sm text-muted-foreground">
						Showing {skip + 1}-{Math.min(skip + limit, totalCount)} of{" "}
						{totalCount} products
					</p>
					<ProductSort currentSort={searchParams.sort} />
				</div>

				{/* Products */}
				<ProductGrid
					products={products}
					currentPage={page}
					totalPages={totalPages}
				/>
			</div>
		</div>
	);
}
