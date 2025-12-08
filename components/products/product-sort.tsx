"use client";

import {useRouter, useSearchParams} from "next/navigation";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";

const sortOptions = [
	{label: "Newest", value: "newest"},
	{label: "Popular", value: "popular"},
	{label: "Price: Low to High", value: "price-asc"},
	{label: "Price: High to Low", value: "price-desc"},
	{label: "Highest Rated", value: "rating"},
];

interface ProductSortProps {
	currentSort?: string;
}

export function ProductSort({currentSort = "newest"}: ProductSortProps) {
	const router = useRouter();
	const searchParams = useSearchParams();

	const handleSortChange = (value: string) => {
		const params = new URLSearchParams(searchParams.toString());
		params.set("sort", value);
		params.delete("page");
		router.push(`?${params.toString()}`);
	};

	return (
		<Select value={currentSort} onValueChange={handleSortChange}>
			<SelectTrigger className="w-[200px]">
				<SelectValue placeholder="Sort by" />
			</SelectTrigger>
			<SelectContent>
				{sortOptions.map((option) => (
					<SelectItem key={option.value} value={option.value}>
						{option.label}
					</SelectItem>
				))}
			</SelectContent>
		</Select>
	);
}
