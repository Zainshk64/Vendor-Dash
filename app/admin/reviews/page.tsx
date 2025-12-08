import {prisma} from "@/lib/prisma";
import {PageHeader} from "@/components/shared/page-header";
import {ReviewsTable} from "@/components/admin/reviews-table";

export default async function AdminReviewsPage() {
	const reviews = await prisma.review.findMany({
		include: {
			user: {
				select: {
					name: true,
					avatar: true,
				},
			},
			product: {
				select: {
					name: true,
					slug: true,
				},
			},
		},
		orderBy: {
			createdAt: "desc",
		},
	});

	return (
		<div className="space-y-6">
			<PageHeader
				title="Reviews"
				description={`Manage ${reviews.length} product reviews`}
			/>
			<ReviewsTable reviews={reviews} />
		</div>
	);
}
