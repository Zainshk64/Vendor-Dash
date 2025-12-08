import {prisma} from "@/lib/prisma";
import {PageHeader} from "@/components/shared/page-header";
import {Card, CardContent} from "@/components/ui/card";
import Link from "next/link";
import * as Icons from "lucide-react";
import {LucideIcon} from "lucide-react";

export default async function CategoriesPage() {
	const categories = await prisma.category.findMany({
		where: {
			isActive: true,
			parentId: null,
		},
		include: {
			_count: {
				select: {
					products: {
						where: {
							isActive: true,
						},
					},
				},
			},
		},
		orderBy: {
			sortOrder: "asc",
		},
	});

	return (
		<div className="container mx-auto px-4 py-8">
			<PageHeader
				title="All Categories"
				description="Browse products by category"
			/>

			<div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
				{categories.map((category) => (
					<CategoryCard key={category.id} category={category} />
				))}
			</div>

			{categories.length === 0 && (
				<Card>
					<CardContent className="p-12 text-center">
						<p className="text-muted-foreground">No categories found</p>
					</CardContent>
				</Card>
			)}
		</div>
	);
}

function CategoryCard({category}: {category: any}) {
	const IconComponent = category.icon
		? (Icons[category.icon as keyof typeof Icons] as LucideIcon)
		: Icons.Package;

	return (
		<Link href={`/categories/${category.slug}`}>
			<Card className="card-hover h-full">
				<CardContent className="p-6">
					{category.image ? (
						<div className="aspect-square relative overflow-hidden rounded-lg mb-4">
							<img
								src={category.image}
								alt={category.name}
								className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
							/>
						</div>
					) : (
						<div className="aspect-square flex items-center justify-center rounded-lg bg-muted/30 mb-4">
							<div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
								<IconComponent className="w-8 h-8 text-primary" />
							</div>
						</div>
					)}

					<h3 className="font-semibold text-lg mb-2 text-center">
						{category.name}
					</h3>

					{category.description && (
						<p className="text-sm text-muted-foreground text-center mb-3 line-clamp-2">
							{category.description}
						</p>
					)}

					<p className="text-sm text-center text-muted-foreground">
						{category._count.products} products
					</p>
				</CardContent>
			</Card>
		</Link>
	);
}
