import Link from "next/link";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import {Button} from "@/components/ui/button";
import {StatusBadge} from "@/components/shared/status-badge";
import {formatPrice, formatDateTime} from "@/lib/utils";
import {ArrowRight} from "lucide-react";

interface RecentOrdersAdminProps {
	orders: any[];
}

export function RecentOrdersAdmin({orders}: RecentOrdersAdminProps) {
	return (
		<Card>
			<CardHeader className="flex flex-row items-center justify-between">
				<CardTitle>Recent Orders</CardTitle>
				<Link href="/admin/orders">
					<Button variant="ghost" size="sm" className="gap-2">
						View All
						<ArrowRight className="w-4 h-4" />
					</Button>
				</Link>
			</CardHeader>
			<CardContent>
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Order Number</TableHead>
							<TableHead>Customer</TableHead>
							<TableHead>Items</TableHead>
							<TableHead>Date</TableHead>
							<TableHead>Total</TableHead>
							<TableHead>Payment</TableHead>
							<TableHead>Status</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{orders.map((order) => (
							<TableRow key={order.id}>
								<TableCell className="font-medium">
									<Link
										href={`/admin/orders/${order.orderNumber}`}
										className="hover:text-primary"
									>
										{order.orderNumber}
									</Link>
								</TableCell>
								<TableCell>
									<div>
										<p className="font-medium">{order.user.name}</p>
										<p className="text-sm text-muted-foreground">
											{order.user.email}
										</p>
									</div>
								</TableCell>
								<TableCell>{order.items.length} items</TableCell>
								<TableCell className="text-sm">
									{formatDateTime(order.createdAt)}
								</TableCell>
								<TableCell className="font-semibold">
									{formatPrice(order.total)}
								</TableCell>
								<TableCell>
									<StatusBadge status={order.paymentStatus} />
								</TableCell>
								<TableCell>
									<StatusBadge status={order.status} />
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</CardContent>
		</Card>
	);
}
