import {LucideIcon} from "lucide-react";
import {Card, CardContent} from "@/components/ui/card";
import {cn} from "@/lib/utils";

interface StatsCardProps {
	title: string;
	value: string | number;
	description?: string;
	icon: LucideIcon;
	trend?: {
		value: number;
		label: string;
	};
	iconColor?: string;
}

export function StatsCard({
	title,
	value,
	description,
	icon: Icon,
	trend,
	iconColor = "text-primary",
}: StatsCardProps) {
	return (
		<Card>
			<CardContent className="p-6">
				<div className="flex items-center justify-between">
					<div className="flex-1">
						<p className="text-sm font-medium text-muted-foreground">{title}</p>
						<div className="flex items-baseline gap-2 mt-2">
							<h3 className="text-2xl font-bold">{value}</h3>
							{trend && (
								<span
									className={cn(
										"text-xs font-medium",
										trend.value > 0 ? "text-green-600" : "text-red-600"
									)}
								>
									{trend.value > 0 ? "+" : ""}
									{trend.value}%
								</span>
							)}
						</div>
						{description && (
							<p className="text-xs text-muted-foreground mt-1">
								{description}
							</p>
						)}
					</div>
					<div
						className={cn(
							"w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center",
							iconColor
						)}
					>
						<Icon className="w-6 h-6" />
					</div>
				</div>
			</CardContent>
		</Card>
	);
}
