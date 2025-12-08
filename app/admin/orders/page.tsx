import {prisma} from "@/lib/prisma";
import {PageHeader} from "@/components/shared/page-header";
import {AdminOrdersTable} from "@/components/admin/admin-orders-table";

export default async function AdminOrdersPage() {
	const orders = await prisma.order.findMany({
		include: {
			user: {
				select: {
					name: true,
					email: true,
				},
			},
			items: true,
		},
		orderBy: {
			createdAt: "desc",
		},
		take: 100,
	});

	return (
		<div className="space-y-6">
			<PageHeader
				title="Orders"
				description={`Manage ${orders.length} orders on the platform`}
			/>
			<AdminOrdersTable orders={orders} />
		</div>
	);
}
