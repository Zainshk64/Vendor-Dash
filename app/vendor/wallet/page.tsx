import {getServerSession} from "next-auth";
import {authOptions} from "@/lib/auth";
import {prisma} from "@/lib/prisma";
import {PageHeader} from "@/components/shared/page-header";
import {VendorWalletCard} from "@/components/vendor/vendor-wallet-card";
import {PayoutHistory} from "@/components/vendor/payout-history";

export default async function VendorWalletPage() {
	const session = await getServerSession(authOptions);

	const vendor = await prisma.vendor.findUnique({
		where: {userId: session!.user.id},
		include: {
			payoutRequests: {
				orderBy: {createdAt: "desc"},
			},
			bankDetails: true,
		},
	});

	if (!vendor) {
		return <div>Vendor not found</div>;
	}

	return (
		<div className="space-y-6">
			<PageHeader
				title="Wallet & Payouts"
				description="Manage your earnings and payout requests"
			/>

			<VendorWalletCard vendor={vendor} />
			<PayoutHistory payouts={vendor.payoutRequests} />
		</div>
	);
}
