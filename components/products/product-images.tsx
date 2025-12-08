"use client";

import {useState} from "react";
import {cn} from "@/lib/utils";
import {ChevronLeft, ChevronRight} from "lucide-react";
import {Button} from "@/components/ui/button";

interface ProductImagesProps {
	images: string[];
	name: string;
}

export function ProductImages({images, name}: ProductImagesProps) {
	const [currentImage, setCurrentImage] = useState(0);

	const productImages =
		images.length > 0
			? images
			: [
					"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop",
			  ];

	const nextImage = () => {
		setCurrentImage((prev) => (prev + 1) % productImages.length);
	};

	const prevImage = () => {
		setCurrentImage(
			(prev) => (prev - 1 + productImages.length) % productImages.length
		);
	};

	return (
		<div className="space-y-4">
			{/* Main Image */}
			<div className="relative aspect-square rounded-lg overflow-hidden bg-muted">
				<img
					src={productImages[currentImage]}
					alt={`${name} - Image ${currentImage + 1}`}
					className="object-cover w-full h-full"
				/>

				{productImages.length > 1 && (
					<>
						<Button
							variant="outline"
							size="icon"
							className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm"
							onClick={prevImage}
						>
							<ChevronLeft className="h-4 w-4" />
						</Button>
						<Button
							variant="outline"
							size="icon"
							className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm"
							onClick={nextImage}
						>
							<ChevronRight className="h-4 w-4" />
						</Button>
					</>
				)}
			</div>

			{/* Thumbnail Gallery */}
			{productImages.length > 1 && (
				<div className="grid grid-cols-4 gap-2">
					{productImages.map((image, index) => (
						<button
							key={index}
							onClick={() => setCurrentImage(index)}
							className={cn(
								"aspect-square rounded-lg overflow-hidden border-2 transition-all",
								index === currentImage
									? "border-primary"
									: "border-transparent hover:border-muted-foreground/50"
							)}
						>
							<img
								src={image}
								alt={`${name} - Thumbnail ${index + 1}`}
								className="object-cover w-full h-full"
							/>
						</button>
					))}
				</div>
			)}
		</div>
	);
}
