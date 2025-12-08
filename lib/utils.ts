import {type ClassValue, clsx} from "clsx";
import {twMerge} from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currency: string = "SAR"): string {
	return new Intl.NumberFormat("en-SA", {
		style: "currency",
		currency: currency,
	}).format(price);
}

export function formatDate(date: Date | string): string {
	return new Intl.DateTimeFormat("en-SA", {
		year: "numeric",
		month: "long",
		day: "numeric",
	}).format(new Date(date));
}

export function formatDateTime(date: Date | string): string {
	return new Intl.DateTimeFormat("en-SA", {
		year: "numeric",
		month: "short",
		day: "numeric",
		hour: "2-digit",
		minute: "2-digit",
	}).format(new Date(date));
}

export function generateOrderNumber(): string {
	const prefix = "ORD";
	const timestamp = Date.now().toString(36).toUpperCase();
	const random = Math.random().toString(36).substring(2, 6).toUpperCase();
	return `${prefix}-${timestamp}-${random}`;
}

export function generateSlug(text: string): string {
	return text
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/(^-|-$)+/g, "");
}

export function truncate(str: string, length: number): string {
	if (str.length <= length) return str;
	return str.substring(0, length) + "...";
}

export function calculateDiscount(price: number, comparePrice: number): number {
	if (!comparePrice || comparePrice <= price) return 0;
	return Math.round(((comparePrice - price) / comparePrice) * 100);
}

export function getInitials(name: string): string {
	return name
		.split(" ")
		.map((word) => word[0])
		.join("")
		.toUpperCase()
		.substring(0, 2);
}

export function calculateCommission(
	amount: number,
	rate: number,
	categoryRate?: number | null
): {commission: number; vendorEarning: number} {
	const effectiveRate = categoryRate ?? rate;
	const commission = (amount * effectiveRate) / 100;
	return {
		commission,
		vendorEarning: amount - commission,
	};
}
