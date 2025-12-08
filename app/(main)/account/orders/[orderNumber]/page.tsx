import {getServerSession} from "next-auth";
import {authOptions} from "@/lib/auth";
import {prisma} from "@/lib/prisma";
import {redirect, notFound} from "next/navigation";
import {
	CheckCircle,
	Package,
	Truck,
	Home,
	Clock,
	MapPin,
	CreditCard,
	FileText,
	ChevronLeft,
	Circle,
	AlertCircle,
	XCircle,
} from "lucide-react";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";
import {Separator} from "@/components/ui/separator";
import {Button} from "@/components/ui/button";
import Link from "next/link";
import {format} from "date-fns";

interface PageProps {
	params: {
		orderNumber: string;
	};
}

// Order status timeline configuration
const ORDER_STATUSES = {
	PENDING: {
		label: "Order Placed",
		icon: Circle,
		color: "text-yellow-600",
		bgColor: "bg-yellow-100",
	},
	CONFIRMED: {
		label: "Order Confirmed",
		icon: CheckCircle,
		color: "text-blue-600",
		bgColor: "bg-blue-100",
	},
	PROCESSING: {
		label: "Processing",
		icon: Package,
		color: "text-purple-600",
		bgColor: "bg-purple-100",
	},
	SHIPPED: {
		label: "Shipped",
		icon: Truck,
		color: "text-orange-600",
		bgColor: "bg-orange-100",
	},
	DELIVERED: {
		label: "Delivered",
		icon: Home,
		color: "text-green-600",
		bgColor: "bg-green-100",
	},
	CANCELLED: {
		label: "Cancelled",
		icon: XCircle,
		color: "text-red-600",
		bgColor: "bg-red-100",
	},
	REFUNDED: {
		label: "Refunded",
		icon: AlertCircle,
		color: "text-gray-600",
		bgColor: "bg-gray-100",
	},
};

const STATUS_FLOW = [
	"PENDING",
	"CONFIRMED",
	"PROCESSING",
	"SHIPPED",
	"DELIVERED",
];

export default async function OrderTrackingPage({params}: PageProps) {
	const session = await getServerSession(authOptions);

	if (!session?.user?.id) {
		redirect("/login");
	}

	const order = await prisma.order.findFirst({
		where: {
			orderNumber: params.orderNumber,
			userId: session.user.id,
		},
		include: {
			address: true,
			items: {
				include: {
					product: true,
					vendor: true,
				},
			},
			transactions: {
				orderBy: {
					createdAt: "desc",
				},
				take: 1,
			},
			shipping: true,
		},
	});

	if (!order) {
		notFound();
	}

	const currentStatusIndex = STATUS_FLOW.indexOf(order.status);
	const isCancelled = order.status === "CANCELLED";
	const isRefunded = order.status === "REFUNDED";
	const latestTransaction = order.transactions[0];

	// Calculate estimated delivery (demo: 3-5 days from order)
	const orderDate = new Date(order.createdAt);
	const estimatedDelivery = new Date(orderDate);
	estimatedDelivery.setDate(estimatedDelivery.getDate() + 5);

	return (
		<div className="container max-w-7xl py-8">
			{/* Header */}
			<div className="flex items-center justify-between mb-8">
				<div className="flex items-center gap-4">
					<Button asChild variant="ghost" size="sm">
						<Link href="/account/orders">
							<ChevronLeft className="w-4 h-4 mr-2" />
							Back to Orders
						</Link>
					</Button>

					<div>
						<h1 className="text-2xl md:text-3xl font-bold">
							Order #{order.orderNumber}
						</h1>
						<p className="text-muted-foreground text-sm">
							Placed on {format(orderDate, "PPP 'at' p")}
						</p>
					</div>
				</div>

				<div className="flex gap-2">
					<Badge
						variant={
							order.paymentStatus === "COMPLETED" ? "default" : "secondary"
						}
					>
						Payment: {order.paymentStatus}
					</Badge>
					<Badge
						variant={
							order.status === "DELIVERED"
								? "default"
								: order.status === "CANCELLED"
								? "destructive"
								: "outline"
						}
					>
						{ORDER_STATUSES[order.status as keyof typeof ORDER_STATUSES]?.label}
					</Badge>
				</div>
			</div>

			<div className="grid lg:grid-cols-3 gap-6">
				{/* Main Content */}
				<div className="lg:col-span-2 space-y-6">
					{/* Order Timeline */}
					{!isCancelled && !isRefunded && (
						<Card>
							<CardHeader>
								<CardTitle className="flex items-center gap-2">
									<Clock className="w-5 h-5" />
									Order Status
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="relative">
									<div className="absolute left-4 top-8 bottom-0 w-0.5 bg-gray-200"></div>

									{STATUS_FLOW.map((status, index) => {
										const statusConfig =
											ORDER_STATUSES[status as keyof typeof ORDER_STATUSES];
										const Icon = statusConfig.icon;
										const isCompleted = index <= currentStatusIndex;
										const isCurrent = index === currentStatusIndex;

										return (
											<div
												key={status}
												className="relative flex items-start mb-8 last:mb-0"
											>
												<div
													className={`
                          relative z-10 w-8 h-8 rounded-full flex items-center justify-center
                          ${isCompleted ? statusConfig.bgColor : "bg-gray-100"}
                          ${
														isCurrent
															? "ring-4 ring-opacity-30 " + statusConfig.color
															: ""
													}
                        `}
												>
													<Icon
														className={`w-4 h-4 ${
															isCompleted ? statusConfig.color : "text-gray-400"
														}`}
													/>
												</div>

												<div className="ml-4 flex-1">
													<p
														className={`font-semibold ${
															isCompleted
																? "text-foreground"
																: "text-muted-foreground"
														}`}
													>
														{statusConfig.label}
													</p>
													{isCurrent && (
														<p className="text-sm text-muted-foreground">
															{status === "SHIPPED" &&
																order.shipping?.trackingNumber && (
																	<>Tracking: {order.shipping.trackingNumber}</>
																)}
															{status === "DELIVERED" && (
																<>Delivered on {format(new Date(), "PPP")}</>
															)}
															{status === "CONFIRMED" && (
																<>
																	Your order has been confirmed and is being
																	prepared
																</>
															)}
															{status === "PROCESSING" && (
																<>Vendor is preparing your items</>
															)}
															{status === "PENDING" && (
																<>Waiting for confirmation</>
															)}
														</p>
													)}
												</div>

												{index === 0 && (
													<span className="text-xs text-muted-foreground">
														{format(orderDate, "MMM d, h:mm a")}
													</span>
												)}
											</div>
										);
									})}
								</div>

								{order.status !== "DELIVERED" &&
									order.status !== "CANCELLED" && (
										<div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
											<p className="text-sm text-blue-800 dark:text-blue-200">
												<strong>Estimated Delivery:</strong>{" "}
												{format(estimatedDelivery, "EEEE, MMMM d, yyyy")}
											</p>
										</div>
									)}
							</CardContent>
						</Card>
					)}

					{/* Cancelled/Refunded Status */}
					{(isCancelled || isRefunded) && (
						<Card className="border-red-200">
							<CardContent className="pt-6">
								<div className="flex items-center gap-3">
									<div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
										<XCircle className="w-6 h-6 text-red-600" />
									</div>
									<div>
										<p className="font-semibold text-lg">
											Order {isCancelled ? "Cancelled" : "Refunded"}
										</p>
										<p className="text-sm text-muted-foreground">
											{isCancelled
												? "This order has been cancelled"
												: "This order has been refunded"}
										</p>
									</div>
								</div>
							</CardContent>
						</Card>
					)}

					{/* Order Items */}
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center gap-2">
								<Package className="w-5 h-5" />
								Order Items ({order.items.length})
							</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="space-y-4">
								{order.items.map((item, index) => (
									<div key={item.id}>
										{index > 0 && <Separator className="my-4" />}
										<div className="flex gap-4">
											<div className="w-20 h-20 bg-muted rounded-lg overflow-hidden flex-shrink-0">
												{item.product.thumbnail ? (
													<img
														src={item.product.thumbnail}
														alt={item.name}
														className="w-full h-full object-cover"
													/>
												) : (
													<div className="w-full h-full flex items-center justify-center">
														<Package className="w-8 h-8 text-muted-foreground" />
													</div>
												)}
											</div>

											<div className="flex-1 min-w-0">
												<h4 className="font-semibold truncate">{item.name}</h4>
												<p className="text-sm text-muted-foreground">
													Sold by {item.vendor.storeName}
												</p>
												<div className="flex items-center gap-4 mt-2 text-sm">
													<span>Qty: {item.quantity}</span>
													<span>×</span>
													<span>{item.price.toFixed(2)} SAR</span>
												</div>
											</div>

											<div className="text-right">
												<p className="font-semibold">
													{item.total.toFixed(2)} SAR
												</p>
											</div>
										</div>
									</div>
								))}
							</div>
						</CardContent>
					</Card>

					{/* Shipping Information */}
					{order.shipping && (
						<Card>
							<CardHeader>
								<CardTitle className="flex items-center gap-2">
									<Truck className="w-5 h-5" />
									Shipping Information
								</CardTitle>
							</CardHeader>
							<CardContent>
								<div className="grid grid-cols-2 gap-4">
									<div>
										<p className="text-sm text-muted-foreground mb-1">
											Carrier
										</p>
										<p className="font-medium">{order.shipping.carrier}</p>
									</div>
									{order.shipping.trackingNumber && (
										<div>
											<p className="text-sm text-muted-foreground mb-1">
												Tracking Number
											</p>
											<p className="font-medium font-mono text-sm">
												{order.shipping.trackingNumber}
											</p>
										</div>
									)}
									{order.shipping.estimatedDelivery && (
										<div>
											<p className="text-sm text-muted-foreground mb-1">
												Expected Delivery
											</p>
											<p className="font-medium">
												{format(
													new Date(order.shipping.estimatedDelivery),
													"PPP"
												)}
											</p>
										</div>
									)}
									{order.shipping.trackingUrl && (
										<div>
											<Button asChild variant="outline" size="sm">
												<a
													href={order.shipping.trackingUrl}
													target="_blank"
													rel="noopener noreferrer"
												>
													Track Package
												</a>
											</Button>
										</div>
									)}
								</div>
							</CardContent>
						</Card>
					)}
				</div>

				{/* Sidebar */}
				<div className="lg:col-span-1 space-y-6">
					{/* Delivery Address */}
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center gap-2 text-base">
								<MapPin className="w-4 h-4" />
								Delivery Address
							</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="text-sm space-y-1">
								<p className="font-semibold">{order.address.name}</p>
								<p className="text-muted-foreground">{order.address.phone}</p>
								<Separator className="my-2" />
								<p className="text-muted-foreground">{order.address.street}</p>
								<p className="text-muted-foreground">
									{order.address.city}
									{order.address.state && `, ${order.address.state}`}{" "}
									{order.address.postalCode}
								</p>
								<p className="text-muted-foreground">{order.address.country}</p>
							</div>
						</CardContent>
					</Card>

					{/* Payment Summary */}
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center gap-2 text-base">
								<CreditCard className="w-4 h-4" />
								Payment Summary
							</CardTitle>
						</CardHeader>
						<CardContent>
							<div className="space-y-2">
								<div className="flex items-center gap-2 mb-3">
									<Badge variant="outline" className="capitalize text-xs">
										{order.paymentMethod?.replace(/_/g, " ")}
									</Badge>
									{latestTransaction && (
										<Badge variant="secondary" className="text-xs">
											{latestTransaction.status}
										</Badge>
									)}
								</div>

								<div className="space-y-2 text-sm">
									<div className="flex justify-between text-muted-foreground">
										<span>Subtotal</span>
										<span>{order.subtotal.toFixed(2)} SAR</span>
									</div>
									<div className="flex justify-between text-muted-foreground">
										<span>Shipping</span>
										<span>{order.shippingCost.toFixed(2)} SAR</span>
									</div>
									<div className="flex justify-between text-muted-foreground">
										<span>Tax (VAT 15%)</span>
										<span>{order.tax.toFixed(2)} SAR</span>
									</div>
									{order.discount > 0 && (
										<div className="flex justify-between text-green-600">
											<span>Discount</span>
											<span>-{order.discount.toFixed(2)} SAR</span>
										</div>
									)}
									<Separator />
									<div className="flex justify-between font-bold text-base">
										<span>Total</span>
										<span>{order.total.toFixed(2)} SAR</span>
									</div>
								</div>

								{latestTransaction?.gatewayTransactionId && (
									<div className="mt-4 pt-4 border-t">
										<p className="text-xs text-muted-foreground">
											Transaction ID
										</p>
										<p className="font-mono text-xs mt-1">
											{latestTransaction.gatewayTransactionId}
										</p>
									</div>
								)}
							</div>
						</CardContent>
					</Card>

					{/* Order Notes */}
					{order.notes && (
						<Card>
							<CardHeader>
								<CardTitle className="flex items-center gap-2 text-base">
									<FileText className="w-4 h-4" />
									Order Notes
								</CardTitle>
							</CardHeader>
							<CardContent>
								<p className="text-sm text-muted-foreground">{order.notes}</p>
							</CardContent>
						</Card>
					)}

					{/* Actions */}
					<Card>
						<CardContent className="pt-6 space-y-3">
							<Button className="w-full" variant="outline" asChild>
								<Link href="/support">Need Help?</Link>
							</Button>

							{order.status === "DELIVERED" && (
								<Button className="w-full" variant="outline" asChild>
									<Link href={`/orders/${order.orderNumber}/review`}>
										Leave a Review
									</Link>
								</Button>
							)}

							<Button className="w-full" variant="outline" asChild>
								<Link href={`/orders/${order.orderNumber}/invoice`}>
									Download Invoice
								</Link>
							</Button>
						</CardContent>
					</Card>
				</div>
			</div>

			{/* Demo Notice */}
			<div className="mt-8 p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg">
				<p className="text-sm text-amber-800 dark:text-amber-200 text-center">
					<strong>🎯 Demo Mode:</strong> Order status updates are simulated for
					demonstration purposes.
				</p>
			</div>
		</div>
	);
}
