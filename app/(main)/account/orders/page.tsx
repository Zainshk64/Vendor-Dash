import {getServerSession} from "next-auth";
import {authOptions} from "@/lib/auth";
import {prisma} from "@/lib/prisma";
import {redirect} from "next/navigation";
import {Package, ChevronRight} from "lucide-react";
import {Card, CardContent} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";
import {Button} from "@/components/ui/button";
import Link from "next/link";
import {format} from "date-fns";

export default async function OrdersPage() {
	const session = await getServerSession(authOptions);

	if (!session?.user?.id) {
		redirect("/login");
	}

	const orders = await prisma.order.findMany({
		where: {userId: session.user.id},
		include: {
			items: {
				include: {
					product: true,
				},
			},
		},
		orderBy: {
			createdAt: "desc",
		},
	});

	if (orders.length === 0) {
		return (
			<div className="container max-w-4xl py-8">
				<h1 className="text-3xl font-bold mb-8">My Orders</h1>

				<div className="flex flex-col items-center justify-center py-12 text-center">
					<div className="w-24 h-24 mb-6 rounded-full bg-muted flex items-center justify-center">
						<Package className="w-12 h-12 text-muted-foreground" />
					</div>

					<h3 className="text-2xl font-semibold mb-2">No orders yet</h3>
					<p className="text-muted-foreground mb-8 max-w-md">
						When you place your first order, it will appear here
					</p>

					<Button asChild size="lg">
						<Link href="/products">Start Shopping</Link>
					</Button>
				</div>
			</div>
		);
	}

	return (
		<div className="container max-w-4xl py-8">
			<h1 className="text-3xl font-bold mb-8">My Orders</h1>

			<div className="space-y-4">
				{orders.map((order) => (
					<Card key={order.id}>
						<CardContent className="p-6">
							<div className="flex items-center justify-between mb-4">
								<div>
									<p className="font-semibold text-lg">
										Order #{order.orderNumber}
									</p>
									<p className="text-sm text-muted-foreground">
										{format(new Date(order.createdAt), "PPP")}
									</p>
								</div>

								<div className="flex items-center gap-2">
									<Badge
										variant={
											order.status === "DELIVERED"
												? "default"
												: order.status === "CANCELLED"
												? "destructive"
												: "outline"
										}
									>
										{order.status}
									</Badge>
									<Button asChild variant="ghost" size="sm">
										<Link href={`/account/orders/${order.orderNumber}`}>
											View
											<ChevronRight className="w-4 h-4 ml-1" />
										</Link>
									</Button>
								</div>
							</div>

							<div className="flex items-center gap-4 overflow-x-auto">
								{order.items.slice(0, 4).map((item) => (
									<div key={item.id} className="flex-shrink-0">
										<div className="w-16 h-16 bg-muted rounded overflow-hidden">
											{item.product.thumbnail ? (
												<img
													src={item.product.thumbnail}
													alt={item.name}
													className="w-full h-full object-cover"
												/>
											) : (
												<div className="w-full h-full flex items-center justify-center">
													<Package className="w-6 h-6 text-muted-foreground" />
												</div>
											)}
										</div>
									</div>
								))}

								{order.items.length > 4 && (
									<div className="flex-shrink-0 w-16 h-16 bg-muted rounded flex items-center justify-center">
										<span className="text-sm text-muted-foreground">
											+{order.items.length - 4}
										</span>
									</div>
								)}
							</div>

							<div className="flex items-center justify-between mt-4 pt-4 border-t">
								<div>
									<p className="text-sm text-muted-foreground">Total</p>
									<p className="font-bold text-lg">
										{order.total.toFixed(2)} SAR
									</p>
								</div>

								<Button asChild>
									<Link href={`/account/orders/${order.orderNumber}`}>
										Track Order
									</Link>
								</Button>
							</div>
						</CardContent>
					</Card>
				))}
			</div>
		</div>
	);
}
