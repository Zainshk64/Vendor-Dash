import {PrismaClient} from "@prisma/client";

const prisma = new PrismaClient();

async function clear() {
	console.log("🗑️  Clearing database...");

	try {
		// Delete in correct order (respecting foreign keys)
		await prisma.cartItem.deleteMany();
		await prisma.cart.deleteMany();
		await prisma.wishlist.deleteMany();
		await prisma.review.deleteMany();
		await prisma.shippingInfo.deleteMany();
		await prisma.transaction.deleteMany();
		await prisma.orderItem.deleteMany();
		await prisma.order.deleteMany();
		await prisma.address.deleteMany();
		await prisma.productVariant.deleteMany();
		await prisma.product.deleteMany();
		await prisma.payoutRequest.deleteMany();
		await prisma.bankDetails.deleteMany();
		await prisma.vendor.deleteMany();
		await prisma.category.deleteMany();
		await prisma.coupon.deleteMany();
		await prisma.banner.deleteMany();
		await prisma.settings.deleteMany();
		await prisma.user.deleteMany();

		console.log("✅ Database cleared successfully!");
	} catch (error) {
		console.error("❌ Error clearing database:", error);
		throw error;
	}
}

clear()
	.catch((e) => {
		console.error(e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
