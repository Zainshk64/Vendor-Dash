import {prisma} from "@/lib/prisma";
import {StatsCard} from "@/components/shared/stats-card";
import {
	DollarSign,
	ShoppingCart,
	Store,
	Users,
	TrendingUp,
	AlertCircle,
} from "lucide-react";
import {formatPrice} from "@/lib/utils";
import {RecentOrdersAdmin} from "@/components/admin/recent-orders-admin";
import {TopVendors} from "@/components/admin/top-vendors";
import {RevenueChart} from "@/components/admin/revenue-chart";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import Link from "next/link";
import {Button} from "@/components/ui/button";

export default async function AdminDashboardPage() {
	// Fetch dashboard stats
	const [
		totalRevenue,
		totalOrders,
		totalVendors,
		totalCustomers,
		pendingPayouts,
		recentOrders,
		topVendors,
	] = await Promise.all([
		// Total Revenue (Commission)
		prisma.orderItem.aggregate({
			where: {
				order: {
					paymentStatus: "COMPLETED",
				},
			},
			_sum: {
				commission: true,
			},
		}),
		// Total Orders
		prisma.order.count(),
		// Total Vendors
		prisma.vendor.count({
			where: {isActive: true},
		}),
		// Total Customers
		prisma.user.count({
			where: {role: "CUSTOMER"},
		}),
		// Pending Payouts
		prisma.payoutRequest.count({
			where: {status: "PENDING"},
		}),
		// Recent Orders
		prisma.order.findMany({
			include: {
				user: {
					select: {
						name: true,
						email: true,
					},
				},
				items: {
					include: {
						product: true,
					},
				},
			},
			orderBy: {createdAt: "desc"},
			take: 5,
		}),
		// Top Vendors by Sales
		prisma.vendor.findMany({
			where: {isActive: true},
			orderBy: {totalSales: "desc"},
			take: 5,
			include: {
				user: {
					select: {
						name: true,
					},
				},
			},
		}),
	]);

	const revenue = totalRevenue._sum.commission || 0;

	// Get product count
	const totalProducts = await prisma.product.count({
		where: {isActive: true},
	});

	return (
		<div className="space-y-6">
			{/* Stats Overview */}
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
				<StatsCard
					title="Total Revenue"
					value={formatPrice(revenue)}
					description="From commissions"
					icon={DollarSign}
					iconColor="text-green-600"
					trend={{value: 12.5, label: "vs last month"}}
				/>
				<StatsCard
					title="Total Orders"
					value={totalOrders.toString()}
					description={`${totalProducts} products listed`}
					icon={ShoppingCart}
					iconColor="text-blue-600"
					trend={{value: 8.2, label: "vs last month"}}
				/>
				<StatsCard
					title="Active Vendors"
					value={totalVendors.toString()}
					description="Verified sellers"
					icon={Store}
					iconColor="text-purple-600"
					trend={{value: 5.1, label: "vs last month"}}
				/>
				<StatsCard
					title="Customers"
					value={totalCustomers.toString()}
					description="Registered users"
					icon={Users}
					iconColor="text-orange-600"
					trend={{value: 15.3, label: "vs last month"}}
				/>
			</div>

			{/* Pending Payouts Alert */}
			{pendingPayouts > 0 && (
				<Card className="border-orange-200 bg-orange-50">
					<CardContent className="p-4 flex items-center justify-between">
						<div className="flex items-center gap-3">
							<AlertCircle className="w-5 h-5 text-orange-600" />
							<div>
								<p className="font-semibold text-orange-900">
									{pendingPayouts} pending payout request
									{pendingPayouts !== 1 ? "s" : ""}
								</p>
								<p className="text-sm text-orange-700">
									Review and process vendor payout requests
								</p>
							</div>
						</div>
						<Link href="/admin/payouts">
							<Button size="sm">Review Payouts</Button>
						</Link>
					</CardContent>
				</Card>
			)}

			{/* Charts */}
			<div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
				{/* Revenue Chart */}
				<RevenueChart />

				{/* Top Vendors */}
				<TopVendors vendors={topVendors} />
			</div>

			{/* Recent Orders */}
			<RecentOrdersAdmin orders={recentOrders} />
		</div>
	);
}
