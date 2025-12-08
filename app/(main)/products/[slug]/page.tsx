import {notFound} from "next/navigation";
import {Metadata} from "next";
import {prisma} from "@/lib/prisma";
import {ProductImages} from "@/components/products/product-images";
import {ProductInfo} from "@/components/products/product-info";
import {ProductTabs} from "@/components/products/product-tabs";
import {RelatedProducts} from "@/components/products/related-products";
import {BreadcrumbNav} from "@/components/shared/breadcrumb-nav";

interface ProductPageProps {
	params: {
		slug: string;
	};
}

export async function generateMetadata({
	params,
}: ProductPageProps): Promise<Metadata> {
	const product = await prisma.product.findUnique({
		where: {slug: params.slug},
		select: {
			name: true,
			shortDescription: true,
			metaTitle: true,
			metaDescription: true,
			thumbnail: true,
		},
	});

	if (!product) {
		return {
			title: "Product Not Found",
		};
	}

	return {
		title: product.metaTitle || product.name,
		description: product.metaDescription || product.shortDescription || "",
		openGraph: {
			title: product.name,
			description: product.shortDescription || "",
			images: product.thumbnail ? [product.thumbnail] : [],
		},
	};
}

export default async function ProductPage({params}: ProductPageProps) {
	const product = await prisma.product.findUnique({
		where: {slug: params.slug, isActive: true},
		include: {
			vendor: {
				include: {
					user: {
						select: {
							name: true,
							email: true,
						},
					},
				},
			},
			category: true,
			variants: true,
			reviews: {
				where: {isApproved: true},
				include: {
					user: {
						select: {
							name: true,
							avatar: true,
						},
					},
				},
				orderBy: {createdAt: "desc"},
				take: 10,
			},
		},
	});

	if (!product) {
		notFound();
	}

	// Fetch related products
	const relatedProducts = await prisma.product.findMany({
		where: {
			categoryId: product.categoryId,
			isActive: true,
			NOT: {
				id: product.id,
			},
		},
		include: {
			vendor: {
				select: {
					storeName: true,
				},
			},
			category: {
				select: {
					name: true,
				},
			},
		},
		take: 4,
		orderBy: {
			salesCount: "desc",
		},
	});

	const breadcrumbs = [
		{label: "Home", href: "/"},
		{label: "Products", href: "/products"},
		{
			label: product.category.name,
			href: `/categories/${product.category.slug}`,
		},
		{label: product.name, href: `/products/${product.slug}`},
	];

	return (
		<div className="container mx-auto px-4 py-8">
			<BreadcrumbNav items={breadcrumbs} />

			<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-6">
				{/* Product Images */}
				<ProductImages images={product.images} name={product.name} />

				{/* Product Info */}
				<ProductInfo product={product} />
			</div>

			{/* Product Tabs */}
			<ProductTabs product={product} reviews={product.reviews} />

			{/* Related Products */}
			{relatedProducts.length > 0 && (
				<RelatedProducts products={relatedProducts} />
			)}
		</div>
	);
}
