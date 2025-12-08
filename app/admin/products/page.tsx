import {prisma} from "@/lib/prisma";
import {PageHeader} from "@/components/shared/page-header";
import {AdminProductsTable} from "@/components/admin/admin-products-table";

export default async function AdminProductsPage() {
	const products = await prisma.product.findMany({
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
		orderBy: {
			createdAt: "desc",
		},
		take: 100,
	});

	return (
		<div className="space-y-6">
			<PageHeader
				title="Products"
				description={`Manage ${products.length} products on the platform`}
			/>
			<AdminProductsTable products={products} />
		</div>
	);
}
