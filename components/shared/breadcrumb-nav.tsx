import Link from "next/link";
import {ChevronRight} from "lucide-react";

interface BreadcrumbItem {
	label: string;
	href: string;
}

interface BreadcrumbNavProps {
	items: BreadcrumbItem[];
}

export function BreadcrumbNav({items}: BreadcrumbNavProps) {
	return (
		<nav className="flex items-center gap-2 text-sm text-muted-foreground">
			{items.map((item, index) => (
				<div key={item.href} className="flex items-center gap-2">
					{index > 0 && <ChevronRight className="w-4 h-4" />}
					{index === items.length - 1 ? (
						<span className="text-foreground font-medium">{item.label}</span>
					) : (
						<Link
							href={item.href}
							className="hover:text-foreground transition-colors"
						>
							{item.label}
						</Link>
					)}
				</div>
			))}
		</nav>
	);
}
