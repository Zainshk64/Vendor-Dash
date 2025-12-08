import {PageHeader} from "@/components/shared/page-header";
import {RevenueChart} from "@/components/admin/revenue-chart";

export default function AdminAnalyticsPage() {
	return (
		<div className="space-y-6">
			<PageHeader
				title="Analytics"
				description="Platform performance metrics"
			/>
			<RevenueChart />
		</div>
	);
}
