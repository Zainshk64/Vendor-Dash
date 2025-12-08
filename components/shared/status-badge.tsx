import {Badge} from "@/components/ui/badge";
import {cn} from "@/lib/utils";

interface StatusBadgeProps {
	status: string;
	className?: string;
}

const statusConfig: Record<string, {label: string; className: string}> = {
	// Order statuses
	PENDING: {label: "Pending", className: "bg-yellow-100 text-yellow-800"},
	CONFIRMED: {label: "Confirmed", className: "bg-blue-100 text-blue-800"},
	PROCESSING: {label: "Processing", className: "bg-purple-100 text-purple-800"},
	SHIPPED: {label: "Shipped", className: "bg-indigo-100 text-indigo-800"},
	DELIVERED: {label: "Delivered", className: "bg-green-100 text-green-800"},
	CANCELLED: {label: "Cancelled", className: "bg-red-100 text-red-800"},
	REFUNDED: {label: "Refunded", className: "bg-gray-100 text-gray-800"},

	// Payment statuses
	COMPLETED: {label: "Completed", className: "bg-green-100 text-green-800"},
	FAILED: {label: "Failed", className: "bg-red-100 text-red-800"},

	// Payout statuses
	APPROVED: {label: "Approved", className: "bg-blue-100 text-blue-800"},
	REJECTED: {label: "Rejected", className: "bg-red-100 text-red-800"},

	// General
	ACTIVE: {label: "Active", className: "bg-green-100 text-green-800"},
	INACTIVE: {label: "Inactive", className: "bg-gray-100 text-gray-800"},
};

export function StatusBadge({status, className}: StatusBadgeProps) {
	const config = statusConfig[status] || {
		label: status,
		className: "bg-gray-100 text-gray-800",
	};

	return (
		<Badge className={cn(config.className, "border-0", className)}>
			{config.label}
		</Badge>
	);
}
