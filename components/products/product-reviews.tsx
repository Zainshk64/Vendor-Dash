"use client";

import {useState} from "react";
import {useSession} from "next-auth/react";
import {Star, ThumbsUp} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Card, CardContent} from "@/components/ui/card";
import {Textarea} from "@/components/ui/textarea";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Progress} from "@/components/ui/progress";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {useToast} from "@/components/ui/use-toast";
import {formatDate, getInitials} from "@/lib/utils";
import {EmptyState} from "@/components/shared/empty-state";
import {MessageSquare} from "lucide-react";

interface ProductReviewsProps {
	productId: string;
	reviews: any[];
	averageRating: number;
	totalReviews: number;
}

export function ProductReviews({
	productId,
	reviews,
	averageRating,
	totalReviews,
}: ProductReviewsProps) {
	const {data: session} = useSession();
	const {toast} = useToast();
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [showReviewForm, setShowReviewForm] = useState(false);
	const [rating, setRating] = useState(0);
	const [hoveredRating, setHoveredRating] = useState(0);
	const [reviewData, setReviewData] = useState({
		title: "",
		comment: "",
	});

	// Calculate rating distribution
	const ratingDistribution = [5, 4, 3, 2, 1].map((star) => {
		const count = reviews.filter((r) => r.rating === star).length;
		const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
		return {star, count, percentage};
	});

	const handleSubmitReview = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!session) {
			toast({
				variant: "destructive",
				title: "Authentication required",
				description: "Please sign in to leave a review",
			});
			return;
		}

		if (rating === 0) {
			toast({
				variant: "destructive",
				title: "Rating required",
				description: "Please select a rating",
			});
			return;
		}

		setIsSubmitting(true);
		try {
			const response = await fetch("/api/reviews", {
				method: "POST",
				headers: {"Content-Type": "application/json"},
				body: JSON.stringify({
					productId,
					rating,
					title: reviewData.title,
					comment: reviewData.comment,
				}),
			});

			if (response.ok) {
				toast({
					title: "Review submitted",
					description: "Your review will be published after approval",
				});
				setShowReviewForm(false);
				setRating(0);
				setReviewData({title: "", comment: ""});
				window.location.reload();
			} else {
				throw new Error("Failed to submit review");
			}
		} catch (error) {
			toast({
				variant: "destructive",
				title: "Error",
				description: "Failed to submit review. Please try again.",
			});
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<div className="space-y-6">
			{/* Rating Summary */}
			<Card>
				<CardContent className="p-6">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
						{/* Average Rating */}
						<div className="text-center">
							<div className="text-5xl font-bold mb-2">
								{averageRating.toFixed(1)}
							</div>
							<div className="flex items-center justify-center gap-1 mb-2">
								{Array.from({length: 5}).map((_, i) => (
									<Star
										key={i}
										className={`w-5 h-5 ${
											i < Math.round(averageRating)
												? "fill-yellow-400 text-yellow-400"
												: "text-gray-300"
										}`}
									/>
								))}
							</div>
							<p className="text-sm text-muted-foreground">
								Based on {totalReviews} reviews
							</p>
						</div>

						{/* Rating Distribution */}
						<div className="space-y-2">
							{ratingDistribution.map(({star, count, percentage}) => (
								<div key={star} className="flex items-center gap-3">
									<div className="flex items-center gap-1 w-20">
										<span className="text-sm font-medium">{star}</span>
										<Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
									</div>
									<Progress value={percentage} className="flex-1" />
									<span className="text-sm text-muted-foreground w-12 text-right">
										{count}
									</span>
								</div>
							))}
						</div>
					</div>

					{/* Write Review Button */}
					{session && !showReviewForm && (
						<Button
							onClick={() => setShowReviewForm(true)}
							className="w-full mt-6"
						>
							Write a Review
						</Button>
					)}
				</CardContent>
			</Card>

			{/* Review Form */}
			{showReviewForm && (
				<Card>
					<CardContent className="p-6">
						<h3 className="text-lg font-semibold mb-4">Write Your Review</h3>
						<form onSubmit={handleSubmitReview} className="space-y-4">
							{/* Star Rating */}
							<div className="space-y-2">
								<Label>Your Rating *</Label>
								<div className="flex gap-2">
									{Array.from({length: 5}).map((_, i) => (
										<button
											key={i}
											type="button"
											onClick={() => setRating(i + 1)}
											onMouseEnter={() => setHoveredRating(i + 1)}
											onMouseLeave={() => setHoveredRating(0)}
											className="transition-transform hover:scale-110"
										>
											<Star
												className={`w-8 h-8 ${
													i < (hoveredRating || rating)
														? "fill-yellow-400 text-yellow-400"
														: "text-gray-300"
												}`}
											/>
										</button>
									))}
								</div>
							</div>

							{/* Review Title */}
							<div className="space-y-2">
								<Label htmlFor="title">Review Title</Label>
								<Input
									id="title"
									placeholder="Summarize your experience"
									value={reviewData.title}
									onChange={(e) =>
										setReviewData({...reviewData, title: e.target.value})
									}
								/>
							</div>

							{/* Review Comment */}
							<div className="space-y-2">
								<Label htmlFor="comment">Your Review *</Label>
								<Textarea
									id="comment"
									placeholder="Share your thoughts about this product"
									rows={4}
									value={reviewData.comment}
									onChange={(e) =>
										setReviewData({...reviewData, comment: e.target.value})
									}
									required
								/>
							</div>

							{/* Action Buttons */}
							<div className="flex gap-2">
								<Button
									type="submit"
									disabled={isSubmitting || rating === 0}
									className="flex-1"
								>
									{isSubmitting ? "Submitting..." : "Submit Review"}
								</Button>
								<Button
									type="button"
									variant="outline"
									onClick={() => setShowReviewForm(false)}
								>
									Cancel
								</Button>
							</div>
						</form>
					</CardContent>
				</Card>
			)}

			{/* Reviews List */}
			{reviews.length > 0 ? (
				<div className="space-y-4">
					<h3 className="text-lg font-semibold">Customer Reviews</h3>
					{reviews.map((review) => (
						<Card key={review.id}>
							<CardContent className="p-6">
								<div className="flex items-start gap-4">
									<Avatar>
										<AvatarImage src={review.user.avatar || ""} />
										<AvatarFallback>
											{getInitials(review.user.name)}
										</AvatarFallback>
									</Avatar>
									<div className="flex-1 space-y-2">
										<div className="flex items-center justify-between">
											<div>
												<p className="font-semibold">{review.user.name}</p>
												<p className="text-sm text-muted-foreground">
													{formatDate(review.createdAt)}
												</p>
											</div>
											<div className="flex items-center gap-1">
												{Array.from({length: 5}).map((_, i) => (
													<Star
														key={i}
														className={`w-4 h-4 ${
															i < review.rating
																? "fill-yellow-400 text-yellow-400"
																: "text-gray-300"
														}`}
													/>
												))}
											</div>
										</div>
										{review.title && (
											<p className="font-medium">{review.title}</p>
										)}
										{review.comment && (
											<p className="text-muted-foreground">{review.comment}</p>
										)}
									</div>
								</div>
							</CardContent>
						</Card>
					))}
				</div>
			) : (
				<EmptyState
					icon={MessageSquare}
					title="No reviews yet"
					description="Be the first to review this product"
				/>
			)}
		</div>
	);
}
