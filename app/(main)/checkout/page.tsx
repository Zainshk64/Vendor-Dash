import {getServerSession} from "next-auth";
import {authOptions} from "@/lib/auth";
import {prisma} from "@/lib/prisma";
import {redirect} from "next/navigation";
import {CheckoutForm} from "@/components/checkout/checkout-form";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Separator} from "@/components/ui/separator";
import {Package} from "lucide-react";

export default async function CheckoutPage() {
	const session = await getServerSession(authOptions);

	if (!session?.user?.id) {
		redirect("/login?callbackUrl=/checkout");
	}

	// Get user's addresses
	const addresses = await prisma.address.findMany({
		where: {userId: session.user.id},
		orderBy: [{isDefault: "desc"}, {createdAt: "desc"}],
	});

	// Get user's cart
	const cart = await prisma.cart.findUnique({
		where: {userId: session.user.id},
		include: {
			items: {
				include: {
					product: {
						include: {
							vendor: true,
						},
					},
				},
			},
		},
	});

	if (!cart || cart.items.length === 0) {
		redirect("/cart");
	}

	// Calculate totals
	const subtotal = cart.items.reduce(
		(sum, item) => sum + item.product.price * item.quantity,
		0
	);

	const shipping = 25.0; // Fixed shipping for demo
	const taxRate = 0.15; // 15% VAT
	const tax = subtotal * taxRate;
	const total = subtotal + shipping + tax;

	return (
		<div className="container max-w-7xl py-8">
			<h1 className="text-3xl font-bold mb-8">Checkout</h1>

			<div className="grid lg:grid-cols-3 gap-8">
				{/* Checkout Form */}
				<div className="lg:col-span-2">
					<CheckoutForm
						addresses={addresses}
						cartItems={cart.items}
						subtotal={subtotal}
						shipping={shipping}
						tax={tax}
						total={total}
					/>
				</div>

				{/* Order Summary */}
				<div className="lg:col-span-1">
					<Card className="sticky top-8">
						<CardHeader>
							<CardTitle>Order Summary</CardTitle>
						</CardHeader>
						<CardContent className="space-y-4">
							<div className="space-y-3">
								{cart.items.map((item) => (
									<div key={item.id} className="flex gap-3">
										<div className="w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
											{item.product.thumbnail ? (
												<img
													src={item.product.thumbnail}
													alt={item.product.name}
													className="w-full h-full object-cover"
												/>
											) : (
												<div className="w-full h-full flex items-center justify-center">
													<Package className="w-6 h-6 text-muted-foreground" />
												</div>
											)}
										</div>
										<div className="flex-1 min-w-0">
											<p className="text-sm font-medium truncate">
												{item.product.name}
											</p>
											<p className="text-xs text-muted-foreground">
												Qty: {item.quantity}
											</p>
										</div>
										<div className="text-sm font-medium">
											{(item.product.price * item.quantity).toFixed(2)} SAR
										</div>
									</div>
								))}
							</div>

							<Separator />

							<div className="space-y-2 text-sm">
								<div className="flex justify-between">
									<span className="text-muted-foreground">Subtotal</span>
									<span>{subtotal.toFixed(2)} SAR</span>
								</div>
								<div className="flex justify-between">
									<span className="text-muted-foreground">Shipping</span>
									<span>{shipping.toFixed(2)} SAR</span>
								</div>
								<div className="flex justify-between">
									<span className="text-muted-foreground">Tax (VAT 15%)</span>
									<span>{tax.toFixed(2)} SAR</span>
								</div>

								<Separator />

								<div className="flex justify-between font-bold text-lg">
									<span>Total</span>
									<span>{total.toFixed(2)} SAR</span>
								</div>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	);
}
