"use client";

import {useState} from "react";
import {useRouter} from "next/navigation";
import Link from "next/link";
import {
	Star,
	Heart,
	ShoppingCart,
	Minus,
	Plus,
	Store,
	Shield,
	Truck,
} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Badge} from "@/components/ui/badge";
import {Separator} from "@/components/ui/separator";
import {formatPrice, calculateDiscount} from "@/lib/utils";
import {useToast} from "@/components/ui/use-toast";

interface ProductInfoProps {
	product: any;
}

export function ProductInfo({product}: ProductInfoProps) {
	const router = useRouter();
	const {toast} = useToast();
	const [quantity, setQuantity] = useState(1);
	const [isAddingToCart, setIsAddingToCart] = useState(false);
	const [isWishlisted, setIsWishlisted] = useState(false);

	const discount = product.comparePrice
		? calculateDiscount(product.price, product.comparePrice)
		: 0;

	const handleAddToCart = async () => {
		setIsAddingToCart(true);
		try {
			const response = await fetch("/api/cart/add", {
				method: "POST",
				headers: {"Content-Type": "application/json"},
				body: JSON.stringify({
					productId: product.id,
					quantity,
				}),
			});

			if (response.ok) {
				toast({
					title: "Added to cart",
					description: `${quantity}x ${product.name} added to your cart`,
				});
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

	const handleBuyNow = async () => {
		await handleAddToCart();
		router.push("/cart");
	};

	const handleToggleWishlist = async () => {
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
			}
		} catch (error) {
			toast({
				variant: "destructive",
				title: "Error",
				description: "Please sign in to manage wishlist",
			});
			router.push("/login");
		}
	};

	const increaseQuantity = () => {
		if (quantity < product.quantity) {
			setQuantity(quantity + 1);
		}
	};

	const decreaseQuantity = () => {
		if (quantity > 1) {
			setQuantity(quantity - 1);
		}
	};

	return (
		<div className="space-y-6">
			{/* Category & SKU */}
			<div className="flex items-center gap-2">
				<Badge variant="secondary">{product.category.name}</Badge>
				{product.sku && (
					<span className="text-sm text-muted-foreground">
						SKU: {product.sku}
					</span>
				)}
			</div>

			{/* Product Name */}
			<div>
				<h1 className="text-3xl font-bold mb-2">{product.name}</h1>
				{product.shortDescription && (
					<p className="text-muted-foreground">{product.shortDescription}</p>
				)}
			</div>

			{/* Rating & Reviews */}
			<div className="flex items-center gap-4">
				<div className="flex items-center gap-2">
					<div className="flex items-center gap-1">
						<Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
						<span className="font-semibold">{product.rating.toFixed(1)}</span>
					</div>
					<span className="text-sm text-muted-foreground">
						({product.reviewCount} reviews)
					</span>
				</div>
				<Separator orientation="vertical" className="h-4" />
				<span className="text-sm text-muted-foreground">
					{product.salesCount} sold
				</span>
			</div>

			{/* Price */}
			<div className="space-y-1">
				<div className="flex items-baseline gap-3">
					<span className="text-4xl font-bold">
						{formatPrice(product.price)}
					</span>
					{product.comparePrice && (
						<>
							<span className="text-xl text-muted-foreground line-through">
								{formatPrice(product.comparePrice)}
							</span>
							<Badge className="bg-red-500 hover:bg-red-600">
								Save {discount}%
							</Badge>
						</>
					)}
				</div>
				<p className="text-sm text-muted-foreground">Tax included</p>
			</div>

			{/* Vendor Info */}
			<div className="flex items-center gap-3 p-4 rounded-lg bg-muted/30 border">
				<Store className="w-5 h-5 text-primary" />
				<div className="flex-1">
					<p className="text-sm text-muted-foreground">Sold by</p>
					<Link
						href={`/vendors/${product.vendor.storeSlug}`}
						className="font-semibold hover:text-primary transition-colors"
					>
						{product.vendor.storeName}
					</Link>
				</div>
				<Badge variant="secondary">⭐ {product.vendor.rating.toFixed(1)}</Badge>
			</div>

			<Separator />

			{/* Stock Status */}
			<div>
				{product.quantity > 0 ? (
					<div className="flex items-center gap-2">
						<div className="w-2 h-2 rounded-full bg-green-500" />
						<span className="text-sm font-medium text-green-600">
							In Stock ({product.quantity} available)
						</span>
					</div>
				) : (
					<div className="flex items-center gap-2">
						<div className="w-2 h-2 rounded-full bg-red-500" />
						<span className="text-sm font-medium text-red-600">
							Out of Stock
						</span>
					</div>
				)}
			</div>

			{/* Quantity Selector */}
			{product.quantity > 0 && (
				<div className="space-y-2">
					<label className="text-sm font-medium">Quantity</label>
					<div className="flex items-center gap-3">
						<div className="flex items-center border rounded-lg">
							<Button
								variant="ghost"
								size="icon"
								onClick={decreaseQuantity}
								disabled={quantity <= 1}
							>
								<Minus className="h-4 w-4" />
							</Button>
							<span className="w-12 text-center font-medium">{quantity}</span>
							<Button
								variant="ghost"
								size="icon"
								onClick={increaseQuantity}
								disabled={quantity >= product.quantity}
							>
								<Plus className="h-4 w-4" />
							</Button>
						</div>
						<span className="text-sm text-muted-foreground">
							Max: {product.quantity}
						</span>
					</div>
				</div>
			)}

			{/* Action Buttons */}
			<div className="flex gap-3">
				<Button
					onClick={handleAddToCart}
					disabled={product.quantity === 0 || isAddingToCart}
					className="flex-1 gap-2"
					size="lg"
				>
					<ShoppingCart className="w-5 h-5" />
					{isAddingToCart ? "Adding..." : "Add to Cart"}
				</Button>
				<Button
					variant="outline"
					size="lg"
					onClick={handleToggleWishlist}
					className={isWishlisted ? "text-red-500" : ""}
				>
					<Heart className={`w-5 h-5 ${isWishlisted ? "fill-red-500" : ""}`} />
				</Button>
			</div>

			{product.quantity > 0 && (
				<Button
					onClick={handleBuyNow}
					variant="secondary"
					size="lg"
					className="w-full"
				>
					Buy Now
				</Button>
			)}

			<Separator />

			{/* Features */}
			<div className="space-y-3">
				<div className="flex items-center gap-3 text-sm">
					<Shield className="w-5 h-5 text-green-600" />
					<span>Secure Payment Guaranteed</span>
				</div>
				<div className="flex items-center gap-3 text-sm">
					<Truck className="w-5 h-5 text-blue-600" />
					<span>Free Shipping on orders over 200 SAR</span>
				</div>
			</div>
		</div>
	);
}
