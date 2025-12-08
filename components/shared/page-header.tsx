import {ReactNode} from "react";
import {Button} from "@/components/ui/button";
import {Separator} from "@/components/ui/separator";

interface PageHeaderProps {
	title: string;
	description?: string;
	action?: {
		label: string;
		onClick: () => void;
		icon?: ReactNode;
	};
}

export function PageHeader({title, description, action}: PageHeaderProps) {
	return (
		<div className="space-y-4">
			<div className="flex items-center justify-between">
				<div>
					<h1 className="text-3xl font-bold tracking-tight">{title}</h1>
					{description && (
						<p className="text-muted-foreground mt-1">{description}</p>
					)}
				</div>
				{action && (
					<Button onClick={action.onClick}>
						{action.icon}
						{action.label}
					</Button>
				)}
			</div>
			<Separator />
		</div>
	);
}
