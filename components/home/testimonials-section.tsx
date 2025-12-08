"use client";

import {Star} from "lucide-react";
import {Card, CardContent} from "@/components/ui/card";

const testimonials = [
	{
		id: 1,
		name: "Sarah Johnson",
		role: "Vendor",
		avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
		rating: 5,
		comment:
			"MarketPlace has transformed my business. The platform is easy to use and the support team is excellent!",
	},
	{
		id: 2,
		name: "Mohammed Ahmed",
		role: "Vendor",
		avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mohammed",
		rating: 5,
		comment:
			"I've been selling here for 6 months and my sales have tripled. Highly recommend to any business owner.",
	},
	{
		id: 3,
		name: "Emily Davis",
		role: "Customer",
		avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
		rating: 5,
		comment:
			"Love the variety of products and fast delivery. Best online marketplace I've used!",
	},
];

export function TestimonialsSection() {
	return (
		<section className="py-16 bg-muted/30">
			<div className="container mx-auto px-4">
				<div className="text-center mb-12">
					<h2 className="text-3xl font-bold mb-4">What Our Users Say</h2>
					<p className="text-muted-foreground max-w-2xl mx-auto">
						Join thousands of satisfied vendors and customers on MarketPlace
					</p>
				</div>

				<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
					{testimonials.map((testimonial) => (
						<Card key={testimonial.id}>
							<CardContent className="p-6">
								<div className="flex items-center gap-4 mb-4">
									<img
										src={testimonial.avatar}
										alt={testimonial.name}
										className="w-12 h-12 rounded-full"
									/>
									<div>
										<h4 className="font-semibold">{testimonial.name}</h4>
										<p className="text-sm text-muted-foreground">
											{testimonial.role}
										</p>
									</div>
								</div>
								<div className="flex gap-1 mb-3">
									{Array.from({length: testimonial.rating}).map((_, i) => (
										<Star
											key={i}
											className="w-4 h-4 fill-yellow-400 text-yellow-400"
										/>
									))}
								</div>
								<p className="text-sm text-muted-foreground">
									"{testimonial.comment}"
								</p>
							</CardContent>
						</Card>
					))}
				</div>
			</div>
		</section>
	);
}
