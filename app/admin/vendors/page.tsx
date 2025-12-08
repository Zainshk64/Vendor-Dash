import {prisma} from "@/lib/prisma";
import {PageHeader} from "@/components/shared/page-header";
import {VendorsTable} from "@/components/admin/vendors-table";

export default async function AdminVendorsPage() {
	const vendors = await prisma.vendor.findMany({
		include: {
			user: {
				select: {
					name: true,
					email: true,
				},
			},
			_count: {
				select: {
					products: true,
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
				title="Vendors"
				description={`Manage ${vendors.length} vendors on the platform`}
			/>
			<VendorsTable vendors={vendors} />
		</div>
	);
}
