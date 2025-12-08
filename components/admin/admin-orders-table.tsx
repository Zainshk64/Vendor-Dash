"use client";

import Link from "next/link";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import {Card, CardContent} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {StatusBadge} from "@/components/shared/status-badge";
import {Eye} from "lucide-react";
import {formatPrice, formatDateTime} from "@/lib/utils";

export function AdminOrdersTable({orders}: {orders: any[]}) {
	return (
		<Card>
			<CardContent className="p-0">
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Order Number</TableHead>
							<TableHead>Customer</TableHead>
							<TableHead>Items</TableHead>
							<TableHead>Total</TableHead>
							<TableHead>Payment</TableHead>
							<TableHead>Status</TableHead>
							<TableHead>Date</TableHead>
							<TableHead className="w-[50px]"></TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{orders.map((order) => (
							<TableRow key={order.id}>
								<TableCell className="font-medium">
									{order.orderNumber}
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
								<TableCell className="font-semibold">
									{formatPrice(order.total)}
								</TableCell>
								<TableCell>
									<StatusBadge status={order.paymentStatus} />
								</TableCell>
								<TableCell>
									<StatusBadge status={order.status} />
								</TableCell>
								<TableCell className="text-sm text-muted-foreground">
									{formatDateTime(order.createdAt)}
								</TableCell>
								<TableCell>
									<Link href={`/track-order?number=${order.orderNumber}`}>
										<Button variant="ghost" size="icon">
											<Eye className="w-4 h-4" />
										</Button>
									</Link>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</CardContent>
		</Card>
	);
}
