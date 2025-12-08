import {getServerSession} from "next-auth";
import {redirect} from "next/navigation";
import {authOptions} from "@/lib/auth";
import {prisma} from "@/lib/prisma";
import {CartItems} from "@/components/cart/cart-items";
import {CartSummary} from "@/components/cart/cart-summary";
import {PageHeader} from "@/components/shared/page-header";
import {EmptyCart} from "@/components/cart/empty-cart";
import Link from "next/link";
import {Button} from "@/components/ui/button";

// Force dynamic rendering
export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function CartPage() {
	const session = await getServerSession(authOptions);

	if (!session?.user?.id) {
		redirect("/login?callbackUrl=/cart");
	}

	try {
		// Simplified query first to debug
		const cart = await prisma.cart.findUnique({
			where: {userId: session.user.id},
			include: {
				items: {
					include: {
						product: true,
					},
				},
			},
		});

		console.log("Cart debug:", {
			cartId: cart?.id,
			userId: session.user.id,
			itemCount: cart?.items?.length || 0,
			items: cart?.items?.map((item) => ({
				id: item.id,
				productId: item.productId,
				quantity: item.quantity,
				productName: item.product?.name,
			})),
		});

		// Now get the full cart with all relationships
		const fullCart = await prisma.cart.findUnique({
			where: {userId: session.user.id},
			include: {
				items: {
					include: {
						product: {
							include: {
								vendor: true,
								category: true,
							},
						},
					},
				},
			},
		});

		const cartItems = fullCart?.items || [];

		if (!fullCart || cartItems.length === 0) {
			return (
				<div className="container mx-auto px-4 py-8">
					<PageHeader title="Shopping Cart" description="Your cart is empty" />
					<div className="mt-8">
						<EmptyCart />
					</div>
				</div>
			);
		}

		// Calculate cart totals (with safety checks)
		const subtotal = cartItems.reduce((sum, item) => {
			const price = item.product?.price || 0;
			const quantity = item.quantity || 0;
			return sum + price * quantity;
		}, 0);

		const shippingCost = subtotal >= 200 ? 0 : 25;
		const tax = subtotal * 0.15; // 15% VAT
		const total = subtotal + shippingCost + tax;

		return (
			<div className="container mx-auto px-4 py-8">
				<PageHeader
					title="Shopping Cart"
					description={`${cartItems.length} ${
						cartItems.length === 1 ? "item" : "items"
					} in your cart`}
				/>

				<div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
					{/* Cart Items */}
					<div className="lg:col-span-2">
						<CartItems items={cartItems} />
					</div>

					{/* Cart Summary */}
					<div className="lg:col-span-1">
						<CartSummary
							subtotal={subtotal}
							shipping={shippingCost}
							tax={tax}
							total={total}
						/>
					</div>
				</div>

				{/* Continue Shopping */}
				<div className="mt-6">
					<Button asChild variant="outline">
						<Link href="/products">Continue Shopping</Link>
					</Button>
				</div>
			</div>
		);
	} catch (error) {
		console.error("Cart page error:", error);

		return (
			<div className="container mx-auto px-4 py-8">
				<PageHeader title="Shopping Cart" description="Error loading cart" />
				<div className="mt-8">
					<p className="text-center text-red-500">
						Error loading cart. Please try refreshing the page.
					</p>
					<pre className="mt-4 p-4 bg-gray-100 rounded text-xs overflow-auto">
						{JSON.stringify(error, null, 2)}
					</pre>
				</div>
			</div>
		);
	}
}
