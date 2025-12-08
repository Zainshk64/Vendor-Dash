"use client";

import {useState} from "react";
import {useRouter} from "next/navigation";
import Link from "next/link";
import {Trash2, Plus, Minus} from "lucide-react";
import {Card, CardContent} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {formatPrice} from "@/lib/utils";
import {useToast} from "@/components/ui/use-toast";
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface CartItemsProps {
	items: any[];
}

export function CartItems({items}: CartItemsProps) {
	const router = useRouter();
	const {toast} = useToast();
	const [deletingItemId, setDeletingItemId] = useState<string | null>(null);
	const [updatingItemId, setUpdatingItemId] = useState<string | null>(null);

	const updateQuantity = async (itemId: string, newQuantity: number) => {
		setUpdatingItemId(itemId);
		try {
			const response = await fetch("/api/cart/update", {
				method: "PUT",
				headers: {"Content-Type": "application/json"},
				body: JSON.stringify({itemId, quantity: newQuantity}),
			});

			if (response.ok) {
				router.refresh();
			} else {
				throw new Error("Failed to update quantity");
			}
		} catch (error) {
			toast({
				variant: "destructive",
				title: "Error",
				description: "Failed to update quantity",
			});
		} finally {
			setUpdatingItemId(null);
		}
	};

	const removeItem = async (itemId: string) => {
		try {
			const response = await fetch("/api/cart/remove", {
				method: "DELETE",
				headers: {"Content-Type": "application/json"},
				body: JSON.stringify({itemId}),
			});

			if (response.ok) {
				toast({
					title: "Item removed",
					description: "Item has been removed from your cart",
				});
				setDeletingItemId(null);
				router.refresh();
			} else {
				throw new Error("Failed to remove item");
			}
		} catch (error) {
			toast({
				variant: "destructive",
				title: "Error",
				description: "Failed to remove item",
			});
		}
	};

	return (
		<div className="space-y-4">
			{items.map((item) => (
				<Card key={item.id}>
					<CardContent className="p-4">
						<div className="flex gap-4">
							{/* Product Image */}
							<Link
								href={`/products/${item.product.slug}`}
								className="flex-shrink-0"
							>
								<img
									src={
										item.product.thumbnail ||
										"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=200&h=200&fit=crop"
									}
									alt={item.product.name}
									className="w-24 h-24 object-cover rounded-lg"
								/>
							</Link>

							{/* Product Info */}
							<div className="flex-1 min-w-0">
								<Link href={`/products/${item.product.slug}`}>
									<h3 className="font-semibold hover:text-primary transition-colors line-clamp-2">
										{item.product.name}
									</h3>
								</Link>
								<p className="text-sm text-muted-foreground mt-1">
									{item.product.vendor.storeName}
								</p>

								{/* Price */}
								<div className="flex items-center gap-2 mt-2">
									<span className="font-bold">
										{formatPrice(item.product.price)}
									</span>
									{item.product.comparePrice && (
										<span className="text-sm text-muted-foreground line-through">
											{formatPrice(item.product.comparePrice)}
										</span>
									)}
								</div>

								{/* Stock Status */}
								{item.product.quantity < item.quantity && (
									<p className="text-sm text-red-600 mt-1">
										Only {item.product.quantity} available
									</p>
								)}
							</div>

							{/* Quantity & Actions */}
							<div className="flex flex-col items-end justify-between">
								{/* Quantity Controls */}
								<div className="flex items-center border rounded-lg">
									<Button
										variant="ghost"
										size="icon"
										className="h-8 w-8"
										onClick={() => updateQuantity(item.id, item.quantity - 1)}
										disabled={item.quantity <= 1 || updatingItemId === item.id}
									>
										<Minus className="h-4 w-4" />
									</Button>
									<span className="w-12 text-center font-medium">
										{item.quantity}
									</span>
									<Button
										variant="ghost"
										size="icon"
										className="h-8 w-8"
										onClick={() => updateQuantity(item.id, item.quantity + 1)}
										disabled={
											item.quantity >= item.product.quantity ||
											updatingItemId === item.id
										}
									>
										<Plus className="h-4 w-4" />
									</Button>
								</div>

								{/* Subtotal */}
								<div className="text-right">
									<p className="text-lg font-bold">
										{formatPrice(item.product.price * item.quantity)}
									</p>
								</div>

								{/* Remove Button */}
								<Button
									variant="ghost"
									size="sm"
									className="text-destructive hover:text-destructive"
									onClick={() => setDeletingItemId(item.id)}
								>
									<Trash2 className="h-4 w-4 mr-1" />
									Remove
								</Button>
							</div>
						</div>
					</CardContent>
				</Card>
			))}

			{/* Delete Confirmation Dialog */}
			<AlertDialog
				open={!!deletingItemId}
				onOpenChange={() => setDeletingItemId(null)}
			>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>Remove item from cart?</AlertDialogTitle>
						<AlertDialogDescription>
							Are you sure you want to remove this item from your cart?
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Cancel</AlertDialogCancel>
						<AlertDialogAction
							onClick={() => deletingItemId && removeItem(deletingItemId)}
							className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
						>
							Remove
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	);
}
