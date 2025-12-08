import {Package, Store, ShoppingCart, Users} from "lucide-react";

interface StatsSectionProps {
	stats: {
		totalProducts: number;
		totalVendors: number;
		totalOrders: number;
		totalCustomers: number;
	};
}

export function StatsSection({stats}: StatsSectionProps) {
	return (
		<section className="py-16 bg-background">
			<div className="container mx-auto px-4">
				<div className="grid grid-cols-2 md:grid-cols-4 gap-8">
					<StatCard
						icon={Package}
						value={stats.totalProducts.toLocaleString()}
						label="Products"
						color="text-blue-600"
					/>
					<StatCard
						icon={Store}
						value={stats.totalVendors.toLocaleString()}
						label="Vendors"
						color="text-green-600"
					/>
					<StatCard
						icon={ShoppingCart}
						value={stats.totalOrders.toLocaleString()}
						label="Orders"
						color="text-purple-600"
					/>
					<StatCard
						icon={Users}
						value={stats.totalCustomers.toLocaleString()}
						label="Customers"
						color="text-orange-600"
					/>
				</div>
			</div>
		</section>
	);
}

function StatCard({
	icon: Icon,
	value,
	label,
	color,
}: {
	icon: any;
	value: string;
	label: string;
	color: string;
}) {
	return (
		<div className="text-center">
			<div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-muted mb-4">
				<Icon className={`w-8 h-8 ${color}`} />
			</div>
			<div className="text-3xl font-bold mb-1">{value}</div>
			<div className="text-muted-foreground">{label}</div>
		</div>
	);
}
