import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Separator} from "@/components/ui/separator";
import {formatPrice} from "@/lib/utils";

interface CheckoutSummaryProps {
	items: any[];
	subtotal: number;
	shipping: number;
	tax: number;
	total: number;
}

export function CheckoutSummary({
	items,
	subtotal,
	shipping,
	tax,
	total,
}: CheckoutSummaryProps) {
	return (
		<Card className="sticky top-4">
			<CardHeader>
				<CardTitle>Order Summary</CardTitle>
			</CardHeader>
			<CardContent className="space-y-4">
				{/* Items List */}
				<div className="space-y-3">
					{items.map((item) => (
						<div key={item.id} className="flex gap-3">
							<img
								src={
									item.product.thumbnail ||
									"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop"
								}
								alt={item.product.name}
								className="w-16 h-16 object-cover rounded"
							/>
							<div className="flex-1 min-w-0">
								<p className="font-medium text-sm line-clamp-2">
									{item.product.name}
								</p>
								<p className="text-sm text-muted-foreground">
									Qty: {item.quantity}
								</p>
								<p className="text-sm font-semibold">
									{formatPrice(item.product.price * item.quantity)}
								</p>
							</div>
						</div>
					))}
				</div>

				<Separator />

				{/* Price Breakdown */}
				<div className="space-y-2">
					<div className="flex justify-between text-sm">
						<span>Subtotal</span>
						<span>{formatPrice(subtotal)}</span>
					</div>
					<div className="flex justify-between text-sm">
						<span>Shipping</span>
						<span className={shipping === 0 ? "text-green-600" : ""}>
							{shipping === 0 ? "FREE" : formatPrice(shipping)}
						</span>
					</div>
					<div className="flex justify-between text-sm">
						<span>Tax (7.5%)</span>
						<span>{formatPrice(tax)}</span>
					</div>
				</div>

				<Separator />

				{/* Total */}
				<div className="flex justify-between items-center">
					<span className="text-lg font-bold">Total</span>
					<span className="text-2xl font-bold">{formatPrice(total)}</span>
				</div>
			</CardContent>
		</Card>
	);
}
