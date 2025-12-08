import {prisma} from "@/lib/prisma";
import {PageHeader} from "@/components/shared/page-header";
import {PayoutsTable} from "@/components/admin/payouts-table";

export default async function AdminPayoutsPage() {
	const payoutRequests = await prisma.payoutRequest.findMany({
		include: {
			vendor: {
				include: {
					user: {
						select: {
							name: true,
							email: true,
						},
					},
					bankDetails: true,
				},
			},
		},
		orderBy: {createdAt: "desc"},
	});

	const pendingCount = payoutRequests.filter(
		(p) => p.status === "PENDING"
	).length;

	return (
		<div className="space-y-6">
			<PageHeader
				title="Payout Requests"
				description={`${pendingCount} pending request${
					pendingCount !== 1 ? "s" : ""
				}`}
			/>

			<PayoutsTable payouts={payoutRequests} />
		</div>
	);
}
