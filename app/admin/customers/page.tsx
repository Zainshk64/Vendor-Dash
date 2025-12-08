import {prisma} from "@/lib/prisma";
import {PageHeader} from "@/components/shared/page-header";
import {CustomersTable} from "@/components/admin/customers-table";

export default async function AdminCustomersPage() {
	const customers = await prisma.user.findMany({
		where: {
			role: "CUSTOMER",
		},
		include: {
			_count: {
				select: {
					orders: true,
				},
			},
		},
		orderBy: {
			createdAt: "desc",
		},
	});

	return (
		<div className="space-y-6">
			<PageHeader
				title="Customers"
				description={`Manage ${customers.length} customers on the platform`}
			/>
			<CustomersTable customers={customers} />
		</div>
	);
}
