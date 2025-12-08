import {getServerSession} from "next-auth";
import {redirect} from "next/navigation";
import {authOptions} from "@/lib/auth";
import {prisma} from "@/lib/prisma";
import {PageHeader} from "@/components/shared/page-header";
import {ProductCard} from "@/components/products/product-card";
import {EmptyState} from "@/components/shared/empty-state";
import {Heart} from "lucide-react";

export default async function WishlistPage() {
	const session = await getServerSession(authOptions);

	if (!session) {
		redirect("/login?callbackUrl=/wishlist");
	}

	const wishlist = await prisma.wishlist.findMany({
		where: {
			userId: session.user.id,
		},
		include: {
			product: {
				include: {
					vendor: {
						select: {
							id: true,
							storeName: true,
						},
					},
					category: {
						select: {
							name: true,
						},
					},
				},
			},
		},
		orderBy: {
			createdAt: "desc",
		},
	});

	return (
		<div className="container mx-auto px-4 py-8">
			<PageHeader
				title="My Wishlist"
				description={`${wishlist.length} ${
					wishlist.length === 1 ? "item" : "items"
				} saved`}
			/>

			<div className="mt-8">
				{wishlist.length > 0 ? (
					<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
						{wishlist.map((item) => (
							<ProductCard key={item.id} product={item.product} />
						))}
					</div>
				) : (
					<EmptyState
						icon={Heart}
						title="Your wishlist is empty"
						description="Start adding products you love to your wishlist"
						action={{
							label: "Browse Products",
							onClick: () => (window.location.href = "/products"),
						}}
					/>
				)}
			</div>
		</div>
	);
}
