import Link from "next/link";
import {ArrowRight, LucideIcon} from "lucide-react";
import * as Icons from "lucide-react";
import {Button} from "@/components/ui/button";

interface Category {
	id: string;
	name: string;
	slug: string;
	image: string | null;
	icon: string | null;
}

interface CategorySectionProps {
	categories: Category[];
}

export function CategorySection({categories}: CategorySectionProps) {
	return (
		<section className="py-16 bg-background">
			<div className="container mx-auto px-4">
				<div className="flex items-center justify-between mb-8">
					<div>
						<h2 className="text-3xl font-bold">Shop by Category</h2>
						<p className="text-muted-foreground mt-2">
							Browse our wide range of categories
						</p>
					</div>
					<Link href="/categories">
						<Button variant="outline" className="gap-2">
							View All
							<ArrowRight className="w-4 h-4" />
						</Button>
					</Link>
				</div>

				<div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6">
					{categories.map((category) => (
						<CategoryCard key={category.id} category={category} />
					))}
				</div>
			</div>
		</section>
	);
}

function CategoryCard({category}: {category: Category}) {
	const IconComponent = category.icon
		? (Icons[category.icon as keyof typeof Icons] as LucideIcon)
		: Icons.Package;

	return (
		<Link href={`/categories/${category.slug}`}>
			<div className="group relative overflow-hidden rounded-lg border bg-card hover:shadow-lg transition-all duration-300 cursor-pointer">
				{category.image ? (
					<div className="aspect-square relative overflow-hidden">
						<img
							src={category.image}
							alt={category.name}
							className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-300"
						/>
						<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
						<div className="absolute bottom-0 left-0 right-0 p-4 text-white">
							<h3 className="font-semibold text-lg">{category.name}</h3>
						</div>
					</div>
				) : (
					<div className="aspect-square flex flex-col items-center justify-center p-6 bg-muted/30">
						<div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
							<IconComponent className="w-8 h-8 text-primary" />
						</div>
						<h3 className="font-semibold text-center">{category.name}</h3>
					</div>
				)}
			</div>
		</Link>
	);
}
