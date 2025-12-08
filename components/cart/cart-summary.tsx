"use client";

import {useState} from "react";
import {useRouter} from "next/navigation";
import {Tag} from "lucide-react";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Separator} from "@/components/ui/separator";
import {formatPrice} from "@/lib/utils";
import {useToast} from "@/components/ui/use-toast";

interface CartSummaryProps {
	subtotal: number;
	shipping: number;
	tax: number;
	total: number;
}

export function CartSummary({
	subtotal,
	shipping,
	tax,
	total,
}: CartSummaryProps) {
	const router = useRouter();
	const {toast} = useToast();
	const [couponCode, setCouponCode] = useState("");
	const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);
	const [discount, setDiscount] = useState(0);

	const applyCoupon = async () => {
		if (!couponCode.trim()) return;

		setIsApplyingCoupon(true);
		try {
			const response = await fetch("/api/coupons/apply", {
				method: "POST",
				headers: {"Content-Type": "application/json"},
				body: JSON.stringify({code: couponCode, subtotal}),
			});

			const data = await response.json();

			if (response.ok) {
				setDiscount(data.discount);
				toast({
					title: "Coupon applied!",
					description: `You saved ${formatPrice(data.discount)}`,
				});
			} else {
				throw new Error(data.error || "Invalid coupon code");
			}
		} catch (error: any) {
			toast({
				variant: "destructive",
				title: "Invalid coupon",
				description: error.message,
			});
		} finally {
			setIsApplyingCoupon(false);
		}
	};

	const finalTotal = total - discount;

	return (
		<Card className="sticky top-4">
			<CardHeader>
				<CardTitle>Order Summary</CardTitle>
			</CardHeader>
			<CardContent className="space-y-4">
				{/* Coupon Code */}
				<div className="space-y-2">
					<label className="text-sm font-medium">Have a coupon?</label>
					<div className="flex gap-2">
						<Input
							placeholder="Enter code"
							value={couponCode}
							onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
						/>
						<Button
							variant="outline"
							onClick={applyCoupon}
							disabled={isApplyingCoupon || !couponCode.trim()}
						>
							<Tag className="w-4 h-4 mr-1" />
							Apply
						</Button>
					</div>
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
					{discount > 0 && (
						<div className="flex justify-between text-sm text-green-600">
							<span>Discount</span>
							<span>-{formatPrice(discount)}</span>
						</div>
					)}
				</div>

				<Separator />

				{/* Total */}
				<div className="flex justify-between items-center">
					<span className="text-lg font-bold">Total</span>
					<span className="text-2xl font-bold">{formatPrice(finalTotal)}</span>
				</div>

				{/* Free Shipping Notice */}
				{shipping > 0 && subtotal < 200 && (
					<div className="bg-blue-50 text-blue-800 text-sm p-3 rounded-lg">
						Add {formatPrice(200 - subtotal)} more to get FREE shipping!
					</div>
				)}

				{/* Checkout Button */}
				<Button
					className="w-full"
					size="lg"
					onClick={() => router.push("/checkout")}
				>
					Proceed to Checkout
				</Button>

				{/* Security Notice */}
				<p className="text-xs text-muted-foreground text-center">
					Secure checkout with SSL encryption
				</p>
			</CardContent>
		</Card>
	);
}
