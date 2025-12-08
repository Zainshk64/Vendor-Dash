import {prisma} from "@/lib/prisma";

export async function generateOrderNumber(): Promise<string> {
	const date = new Date();
	const year = date.getFullYear().toString().slice(-2);
	const month = (date.getMonth() + 1).toString().padStart(2, "0");
	const day = date.getDate().toString().padStart(2, "0");

	// Get count of orders today
	const startOfDay = new Date(date.setHours(0, 0, 0, 0));
	const endOfDay = new Date(date.setHours(23, 59, 59, 999));

	const todayOrdersCount = await prisma.order.count({
		where: {
			createdAt: {
				gte: startOfDay,
				lte: endOfDay,
			},
		},
	});

	const sequence = (todayOrdersCount + 1).toString().padStart(4, "0");

	return `ORD-${year}${month}${day}-${sequence}`;
}
