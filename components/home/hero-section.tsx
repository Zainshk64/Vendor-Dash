"use client";

import {useState, useEffect} from "react";
import Link from "next/link";
import {ChevronLeft, ChevronRight} from "lucide-react";
import {Button} from "@/components/ui/button";
import {cn} from "@/lib/utils";

interface Banner {
	id: string;
	title: string;
	subtitle: string | null;
	image: string;
	link: string | null;
}

interface HeroSectionProps {
	banners: Banner[];
}

export function HeroSection({banners}: HeroSectionProps) {
	const [currentSlide, setCurrentSlide] = useState(0);

	useEffect(() => {
		if (banners.length <= 1) return;

		const timer = setInterval(() => {
			setCurrentSlide((prev) => (prev + 1) % banners.length);
		}, 5000);

		return () => clearInterval(timer);
	}, [banners.length]);

	const nextSlide = () => {
		setCurrentSlide((prev) => (prev + 1) % banners.length);
	};

	const prevSlide = () => {
		setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
	};

	if (banners.length === 0) {
		return (
			<section className="relative h-[500px] bg-gradient-to-r from-blue-600 to-purple-600">
				<div className="container mx-auto px-4 h-full flex items-center">
					<div className="text-white max-w-2xl">
						<h1 className="text-5xl font-bold mb-4">Welcome to MarketPlace</h1>
						<p className="text-xl mb-8 text-white/90">
							Discover amazing products from verified vendors
						</p>
						<Link href="/products">
							<Button size="lg" variant="secondary">
								Shop Now
							</Button>
						</Link>
					</div>
				</div>
			</section>
		);
	}

	return (
		<section className="relative h-[500px] overflow-hidden">
			{/* Slides */}
			{banners.map((banner, index) => (
				<div
					key={banner.id}
					className={cn(
						"absolute inset-0 transition-opacity duration-500",
						index === currentSlide ? "opacity-100" : "opacity-0"
					)}
				>
					<div
						className="absolute inset-0 bg-cover bg-center"
						style={{backgroundImage: `url(${banner.image})`}}
					>
						<div className="absolute inset-0 bg-black/40" />
					</div>
					<div className="relative container mx-auto px-4 h-full flex items-center">
						<div className="text-white max-w-2xl">
							<h1 className="text-5xl font-bold mb-4 animate-fade-in">
								{banner.title}
							</h1>
							{banner.subtitle && (
								<p className="text-xl mb-8 text-white/90 animate-fade-in">
									{banner.subtitle}
								</p>
							)}
							{banner.link && (
								<Link href={banner.link}>
									<Button size="lg" variant="secondary">
										Shop Now
									</Button>
								</Link>
							)}
						</div>
					</div>
				</div>
			))}

			{/* Navigation Arrows */}
			{banners.length > 1 && (
				<>
					<button
						onClick={prevSlide}
						className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors z-10"
					>
						<ChevronLeft className="w-6 h-6" />
					</button>
					<button
						onClick={nextSlide}
						className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors z-10"
					>
						<ChevronRight className="w-6 h-6" />
					</button>
				</>
			)}

			{/* Dots Indicator */}
			{banners.length > 1 && (
				<div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
					{banners.map((_, index) => (
						<button
							key={index}
							onClick={() => setCurrentSlide(index)}
							className={cn(
								"w-2 h-2 rounded-full transition-all",
								index === currentSlide
									? "bg-white w-8"
									: "bg-white/50 hover:bg-white/75"
							)}
						/>
					))}
				</div>
			)}
		</section>
	);
}
