"use client";

import {useRouter} from "next/navigation";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import {Card, CardContent} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Badge} from "@/components/ui/badge";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {Star, Check, X} from "lucide-react";
import {formatDate, getInitials} from "@/lib/utils";
import {useToast} from "@/components/ui/use-toast";

export function ReviewsTable({reviews}: {reviews: any[]}) {
	const router = useRouter();
	const {toast} = useToast();

	const approveReview = async (reviewId: string) => {
		try {
			const response = await fetch(`/api/admin/reviews/${reviewId}/approve`, {
				method: "PUT",
			});

			if (response.ok) {
				toast({title: "Review approved"});
				router.refresh();
			}
		} catch (error) {
			toast({
				variant: "destructive",
				title: "Error",
				description: "Failed to approve review",
			});
		}
	};

	const rejectReview = async (reviewId: string) => {
		try {
			const response = await fetch(`/api/admin/reviews/${reviewId}`, {
				method: "DELETE",
			});

			if (response.ok) {
				toast({title: "Review deleted"});
				router.refresh();
			}
		} catch (error) {
			toast({
				variant: "destructive",
				title: "Error",
				description: "Failed to delete review",
			});
		}
	};

	return (
		<Card>
			<CardContent className="p-0">
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Customer</TableHead>
							<TableHead>Product</TableHead>
							<TableHead>Rating</TableHead>
							<TableHead>Review</TableHead>
							<TableHead>Status</TableHead>
							<TableHead>Date</TableHead>
							<TableHead className="w-[100px]">Actions</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{reviews.map((review) => (
							<TableRow key={review.id}>
								<TableCell>
									<div className="flex items-center gap-2">
										<Avatar className="w-8 h-8">
											<AvatarImage src={review.user.avatar || ""} />
											<AvatarFallback className="text-xs">
												{getInitials(review.user.name)}
											</AvatarFallback>
										</Avatar>
										<span className="text-sm">{review.user.name}</span>
									</div>
								</TableCell>
								<TableCell className="max-w-[200px] truncate">
									{review.product.name}
								</TableCell>
								<TableCell>
									<div className="flex items-center gap-1">
										{Array.from({length: review.rating}).map((_, i) => (
											<Star
												key={i}
												className="w-4 h-4 fill-yellow-400 text-yellow-400"
											/>
										))}
									</div>
								</TableCell>
								<TableCell className="max-w-[300px]">
									{review.title && (
										<p className="font-medium text-sm">{review.title}</p>
									)}
									{review.comment && (
										<p className="text-sm text-muted-foreground truncate">
											{review.comment}
										</p>
									)}
								</TableCell>
								<TableCell>
									<Badge variant={review.isApproved ? "default" : "secondary"}>
										{review.isApproved ? "Approved" : "Pending"}
									</Badge>
								</TableCell>
								<TableCell className="text-sm text-muted-foreground">
									{formatDate(review.createdAt)}
								</TableCell>
								<TableCell>
									{!review.isApproved && (
										<div className="flex items-center gap-1">
											<Button
												variant="ghost"
												size="icon"
												onClick={() => approveReview(review.id)}
											>
												<Check className="w-4 h-4 text-green-600" />
											</Button>
											<Button
												variant="ghost"
												size="icon"
												onClick={() => rejectReview(review.id)}
											>
												<X className="w-4 h-4 text-red-600" />
											</Button>
										</div>
									)}
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</CardContent>
		</Card>
	);
}
