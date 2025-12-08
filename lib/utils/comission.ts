import {prisma} from "@/lib/prisma";

export async function calculateCommission(
	productId: string,
	categoryId: string,
	amount: number
): Promise<number> {
	// Check for product-specific commission
	const product = await prisma.product.findUnique({
		where: {id: productId},
		select: {commissionRate: true},
	});

	if (product?.commissionRate) {
		return (amount * product.commissionRate) / 100;
	}

	// Check for category-specific commission
	const category = await prisma.category.findUnique({
		where: {id: categoryId},
		select: {commissionRate: true},
	});

	if (category?.commissionRate) {
		return (amount * category.commissionRate) / 100;
	}

	// Use global commission rate
	const settings = await prisma.settings.findFirst({
		select: {defaultCommissionRate: true},
	});

	const commissionRate = settings?.defaultCommissionRate || 10; // Default 10%
	return (amount * commissionRate) / 100;
}
