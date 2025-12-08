"use client";

import Link from "next/link";
import {Heart, ShoppingCart, Star} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Badge} from "@/components/ui/badge";
import {formatPrice, calculateDiscount} from "@/lib/utils";
import {useState} from "react";
import {useRouter} from "next/navigation";
import {useToast} from "@/components/ui/use-toast";

interface ProductCardProps {
	product: {
		id: string;
		name: string;
		slug: string;
		price: number;
		comparePrice: number | null;
		thumbnail: string | null;
		rating: number;
		reviewCount: number;
		vendor?: {
			storeName: string;
		};
	};
}

export function ProductCard({product}: ProductCardProps) {
	const router = useRouter();
	const {toast} = useToast();
	const [isWishlisted, setIsWishlisted] = useState(false);
	const [isAddingToCart, setIsAddingToCart] = useState(false);

	const discount = product.comparePrice
		? calculateDiscount(product.price, product.comparePrice)
		: 0;

	const handleAddToCart = async (e: React.MouseEvent) => {
		e.preventDefault();
		setIsAddingToCart(true);

		try {
			const response = await fetch("/api/cart/add", {
				method: "POST",
				headers: {"Content-Type": "application/json"},
				body: JSON.stringify({productId: product.id, quantity: 1}),
			});

			if (response.ok) {
				toast({
					title: "Added to cart",
					description: `${product.name} has been added to your cart`,
				});
				// Trigger page refresh to update cart counter
				window.dispatchEvent(new Event("cartUpdated"));
			} else {
				throw new Error("Failed to add to cart");
			}
		} catch (error) {
			toast({
				variant: "destructive",
				title: "Error",
				description: "Please sign in to add items to cart",
			});
			router.push("/login");
		} finally {
			setIsAddingToCart(false);
		}
	};

	const handleToggleWishlist = async (e: React.MouseEvent) => {
		e.preventDefault();

		try {
			const response = await fetch("/api/wishlist/toggle", {
				method: "POST",
				headers: {"Content-Type": "application/json"},
				body: JSON.stringify({productId: product.id}),
			});

			if (response.ok) {
				setIsWishlisted(!isWishlisted);
				toast({
					title: isWishlisted ? "Removed from wishlist" : "Added to wishlist",
				});
			} else {
				throw new Error("Failed to update wishlist");
			}
		} catch (error) {
			toast({
				variant: "destructive",
				title: "Error",
				description: "Please sign in to manage your wishlist",
			});
			router.push("/login");
		}
	};

	return (
		<Link href={`/products/${product.slug}`}>
			<div className="group relative overflow-hidden rounded-lg border bg-card hover:shadow-lg transition-all duration-300 card-hover">
				{/* Discount Badge */}
				{discount > 0 && (
					<Badge className="absolute top-2 left-2 z-10 bg-red-500 hover:bg-red-600">
						-{discount}%
					</Badge>
				)}

				{/* Wishlist Button */}
				<button
					onClick={handleToggleWishlist}
					className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors"
				>
					<Heart
						className={`w-4 h-4 ${
							isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"
						}`}
					/>
				</button>

				{/* Product Image */}
				<div className="aspect-square relative overflow-hidden bg-muted">
					<img
						src={
							product.thumbnail ||
							"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop"
						}
						alt={product.name}
						className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
					/>
				</div>

				{/* Product Info */}
				<div className="p-4">
					{/* Vendor Name */}
					{product.vendor && (
						<p className="text-xs text-muted-foreground mb-1">
							{product.vendor.storeName}
						</p>
					)}

					{/* Product Name */}
					<h3 className="font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors">
						{product.name}
					</h3>

					{/* Rating */}
					<div className="flex items-center gap-2 mb-2">
						<div className="flex items-center gap-1">
							<Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
							<span className="text-sm font-medium">{product.rating}</span>
						</div>
						<span className="text-xs text-muted-foreground">
							({product.reviewCount})
						</span>
					</div>

					{/* Price */}
					<div className="flex items-center gap-2 mb-3">
						<span className="text-lg font-bold">
							{formatPrice(product.price)}
						</span>
						{product.comparePrice && (
							<span className="text-sm text-muted-foreground line-through">
								{formatPrice(product.comparePrice)}
							</span>
						)}
					</div>

					{/* Add to Cart Button */}
					<Button
						onClick={handleAddToCart}
						disabled={isAddingToCart}
						className="w-full gap-2"
						size="sm"
					>
						<ShoppingCart className="w-4 h-4" />
						{isAddingToCart ? "Adding..." : "Add to Cart"}
					</Button>
				</div>
			</div>
		</Link>
	);
}
