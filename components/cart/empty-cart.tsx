"use client";

import {ShoppingCart} from "lucide-react";
import {Button} from "@/components/ui/button";
import Link from "next/link";

export function EmptyCart() {
	return (
		<div className="flex flex-col items-center justify-center py-12 px-4 text-center">
			<div className="w-16 h-16 mb-4 rounded-full bg-muted flex items-center justify-center">
				<ShoppingCart className="w-8 h-8 text-muted-foreground" />
			</div>

			<h3 className="text-xl font-semibold mb-2">Your cart is empty</h3>
			<p className="text-muted-foreground mb-6 max-w-md">
				Add some products to your cart to get started
			</p>

			<Button asChild>
				<Link href="/products">Start Shopping</Link>
			</Button>
		</div>
	);
}
