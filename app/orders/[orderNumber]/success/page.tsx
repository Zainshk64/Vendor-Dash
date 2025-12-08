import {getServerSession} from "next-auth";
import {authOptions} from "@/lib/auth";
import {prisma} from "@/lib/prisma";
import {redirect} from "next/navigation";
import {
	CheckCircle,
	Package,
	MapPin,
	CreditCard,
	FileText,
	TruckIcon,
} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";
import {Separator} from "@/components/ui/separator";
import Link from "next/link";

interface PageProps {
	params: {
		orderNumber: string;
	};
}

export default async function OrderSuccessPage({params}: PageProps) {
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
		},
	});

	if (!order) {
		redirect("/");
	}

	const latestTransaction = order.transactions[0];

	return (
		<div className="container max-w-4xl py-8 md:py-16">
			{/* Success Header */}
			<div className="text-center mb-8">
				<div className="flex justify-center mb-4">
					<div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
						<CheckCircle className="w-12 h-12 text-green-600 dark:text-green-500" />
					</div>
				</div>

				<h1 className="text-3xl md:text-4xl font-bold mb-2">
					Order Placed Successfully!
				</h1>
				<p className="text-muted-foreground text-lg">
					Thank you for your order. We'll send shipping updates to your email.
				</p>
			</div>

			{/* Order Number Card */}
			<Card className="mb-6">
				<CardContent className="pt-6">
					<div className="flex items-center justify-between flex-wrap gap-4">
						<div>
							<p className="text-sm text-muted-foreground mb-1">Order Number</p>
							<p className="text-2xl font-bold font-mono">
								{order.orderNumber}
							</p>
							<p className="text-xs text-muted-foreground mt-1">
								Placed on{" "}
								{new Date(order.createdAt).toLocaleDateString("en-US", {
									year: "numeric",
									month: "long",
									day: "numeric",
									hour: "2-digit",
									minute: "2-digit",
								})}
							</p>
						</div>
						<div className="flex flex-col gap-2">
							<Badge
								variant={
									order.paymentStatus === "COMPLETED" ? "default" : "secondary"
								}
								className="text-sm"
							>
								{order.paymentStatus}
							</Badge>
							<Badge variant="outline" className="text-sm">
								{order.status}
							</Badge>
						</div>
					</div>

					{latestTransaction && (
						<div className="mt-4 pt-4 border-t">
							<div className="flex items-center justify-between">
								<div>
									<p className="text-sm text-muted-foreground">
										Transaction ID
									</p>
									<p className="font-mono text-sm font-medium">
										{latestTransaction.gatewayTransactionId}
									</p>
								</div>
								<Badge variant="secondary" className="text-xs">
									{latestTransaction.paymentGateway}
								</Badge>
							</div>
						</div>
					)}
				</CardContent>
			</Card>

			<div className="grid md:grid-cols-2 gap-6 mb-6">
				{/* Shipping Address */}
				<Card>
					<CardHeader>
						<CardTitle className="flex items-center gap-2 text-lg">
							<MapPin className="w-5 h-5" />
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
						<CardTitle className="flex items-center gap-2 text-lg">
							<CreditCard className="w-5 h-5" />
							Payment Summary
						</CardTitle>
					</CardHeader>
					<CardContent>
						<div className="text-sm space-y-2">
							<div className="flex items-center gap-2 mb-3">
								<Badge variant="outline" className="capitalize">
									{order.paymentMethod?.replace(/_/g, " ")}
								</Badge>
							</div>

							<div className="space-y-2 text-muted-foreground">
								<div className="flex justify-between">
									<span>Subtotal</span>
									<span>{order.subtotal.toFixed(2)} SAR</span>
								</div>
								<div className="flex justify-between">
									<span>Shipping</span>
									<span>{order.shippingCost.toFixed(2)} SAR</span>
								</div>
								<div className="flex justify-between">
									<span>Tax (VAT 15%)</span>
									<span>{order.tax.toFixed(2)} SAR</span>
								</div>
								{order.discount > 0 && (
									<div className="flex justify-between text-green-600">
										<span>Discount</span>
										<span>-{order.discount.toFixed(2)} SAR</span>
									</div>
								)}
								<Separator className="my-2" />
								<div className="flex justify-between font-bold text-foreground text-base">
									<span>Total Paid</span>
									<span>{order.total.toFixed(2)} SAR</span>
								</div>
							</div>
						</div>
					</CardContent>
				</Card>
			</div>

			{/* Order Items */}
			<Card className="mb-6">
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
										<p className="text-sm text-muted-foreground mt-1">
											Qty: {item.quantity} × {item.price.toFixed(2)} SAR
										</p>
									</div>

									<div className="text-right">
										<p className="font-semibold">{item.total.toFixed(2)} SAR</p>
									</div>
								</div>
							</div>
						))}
					</div>
				</CardContent>
			</Card>

			{/* Order Notes */}
			{order.notes && (
				<Card className="mb-6">
					<CardHeader>
						<CardTitle className="flex items-center gap-2 text-lg">
							<FileText className="w-5 h-5" />
							Order Notes
						</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-sm text-muted-foreground">{order.notes}</p>
					</CardContent>
				</Card>
			)}

			{/* Next Steps */}
			<Card className="mb-6 border-blue-200 bg-blue-50 dark:bg-blue-950/20">
				<CardHeader>
					<CardTitle className="flex items-center gap-2 text-lg text-blue-900 dark:text-blue-100">
						<TruckIcon className="w-5 h-5" />
						What's Next?
					</CardTitle>
				</CardHeader>
				<CardContent className="text-sm text-blue-800 dark:text-blue-200 space-y-2">
					<p>✓ Order confirmation sent to your email</p>
					<p>✓ Vendors are preparing your items</p>
					<p>✓ You'll receive tracking information once shipped</p>
					<p>✓ Estimated delivery: 3-5 business days</p>
				</CardContent>
			</Card>

			{/* Action Buttons */}
			<div className="flex flex-col sm:flex-row gap-3">
				<Button asChild className="flex-1" size="lg">
					<Link href={`/account/orders/${order.orderNumber}`}>Track Order</Link>
				</Button>
				<Button asChild variant="outline" className="flex-1" size="lg">
					<Link href="/">Continue Shopping</Link>
				</Button>
			</div>

			{/* Demo Notice */}
			<div className="mt-8 p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg text-center">
				<p className="text-sm text-amber-800 dark:text-amber-200">
					<strong>🎯 Demo Mode:</strong> This is a simulated transaction for
					demonstration purposes. No actual payment was processed.
				</p>
			</div>
		</div>
	);
}
