"use client";

import {useRouter, useSearchParams} from "next/navigation";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Checkbox} from "@/components/ui/checkbox";
import {Label} from "@/components/ui/label";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Star} from "lucide-react";
import {useState} from "react";

interface ProductFiltersProps {
	categories: Array<{id: string; name: string; slug: string}>;
	currentFilters: {
		category?: string;
		minPrice?: string;
		maxPrice?: string;
		rating?: string;
	};
}

export function ProductFilters({
	categories,
	currentFilters,
}: ProductFiltersProps) {
	const router = useRouter();
	const searchParams = useSearchParams();
	const [minPrice, setMinPrice] = useState(currentFilters.minPrice || "");
	const [maxPrice, setMaxPrice] = useState(currentFilters.maxPrice || "");

	const updateFilter = (key: string, value: string | null) => {
		const params = new URLSearchParams(searchParams.toString());
		if (value) {
			params.set(key, value);
		} else {
			params.delete(key);
		}
		params.delete("page");
		router.push(`?${params.toString()}`);
	};

	const applyPriceFilter = () => {
		const params = new URLSearchParams(searchParams.toString());
		if (minPrice) {
			params.set("minPrice", minPrice);
		} else {
			params.delete("minPrice");
		}
		if (maxPrice) {
			params.set("maxPrice", maxPrice);
		} else {
			params.delete("maxPrice");
		}
		params.delete("page");
		router.push(`?${params.toString()}`);
	};

	const clearFilters = () => {
		router.push("/products");
	};

	const hasActiveFilters =
		currentFilters.category ||
		currentFilters.minPrice ||
		currentFilters.maxPrice ||
		currentFilters.rating;

	return (
		<div className="space-y-4">
			{/* Clear Filters */}
			{hasActiveFilters && (
				<Button variant="outline" className="w-full" onClick={clearFilters}>
					Clear All Filters
				</Button>
			)}

			{/* Categories */}
			<Card>
				<CardHeader>
					<CardTitle className="text-base">Categories</CardTitle>
				</CardHeader>
				<CardContent className="space-y-3">
					{categories.map((category) => (
						<div key={category.id} className="flex items-center space-x-2">
							<Checkbox
								id={`category-${category.id}`}
								checked={currentFilters.category === category.slug}
								onCheckedChange={(checked) =>
									updateFilter("category", checked ? category.slug : null)
								}
							/>
							<Label
								htmlFor={`category-${category.id}`}
								className="text-sm font-normal cursor-pointer"
							>
								{category.name}
							</Label>
						</div>
					))}
				</CardContent>
			</Card>

			{/* Price Range - Simple Inputs */}
			<Card>
				<CardHeader>
					<CardTitle className="text-base">Price Range (SAR)</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					<div className="grid grid-cols-2 gap-2">
						<div className="space-y-1">
							<Label htmlFor="minPrice" className="text-xs">
								Min
							</Label>
							<Input
								id="minPrice"
								type="number"
								placeholder="0"
								value={minPrice}
								onChange={(e) => setMinPrice(e.target.value)}
								min="0"
							/>
						</div>
						<div className="space-y-1">
							<Label htmlFor="maxPrice" className="text-xs">
								Max
							</Label>
							<Input
								id="maxPrice"
								type="number"
								placeholder="1000"
								value={maxPrice}
								onChange={(e) => setMaxPrice(e.target.value)}
								min="0"
							/>
						</div>
					</div>
					<Button size="sm" className="w-full" onClick={applyPriceFilter}>
						Apply Price Filter
					</Button>
				</CardContent>
			</Card>

			{/* Rating */}
			<Card>
				<CardHeader>
					<CardTitle className="text-base">Rating</CardTitle>
				</CardHeader>
				<CardContent className="space-y-3">
					{[4, 3, 2, 1].map((rating) => (
						<div key={rating} className="flex items-center space-x-2">
							<Checkbox
								id={`rating-${rating}`}
								checked={currentFilters.rating === rating.toString()}
								onCheckedChange={(checked) =>
									updateFilter("rating", checked ? rating.toString() : null)
								}
							/>
							<Label
								htmlFor={`rating-${rating}`}
								className="text-sm font-normal cursor-pointer flex items-center gap-1"
							>
								{Array.from({length: 5}).map((_, i) => (
									<Star
										key={i}
										className={`w-4 h-4 ${
											i < rating
												? "fill-yellow-400 text-yellow-400"
												: "text-gray-300"
										}`}
									/>
								))}
								<span className="ml-1">& Up</span>
							</Label>
						</div>
					))}
				</CardContent>
			</Card>
		</div>
	);
}
