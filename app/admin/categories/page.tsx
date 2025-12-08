import {prisma} from "@/lib/prisma";
import {PageHeader} from "@/components/shared/page-header";
import {CategoriesTable} from "@/components/admin/categories-table";

export default async function AdminCategoriesPage() {
	const categories = await prisma.category.findMany({
		include: {
			_count: {
				select: {
					products: true,
				},
			},
		},
		orderBy: {
			sortOrder: "asc",
		},
	});

	return (
		<div className="space-y-6">
			<PageHeader
				title="Categories"
				description={`Manage ${categories.length} product categories`}
			/>
			<CategoriesTable categories={categories} />
		</div>
	);
}
