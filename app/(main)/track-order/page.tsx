"use client";

import {useState} from "react";
import {Search, Package, MapPin, CheckCircle, Truck} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Label} from "@/components/ui/label";
import {Badge} from "@/components/ui/badge";
import {formatDateTime} from "@/lib/utils";

export default function TrackOrderPage() {
	const [trackingNumber, setTrackingNumber] = useState("");
	const [orderData, setOrderData] = useState<any>(null);
	const [isLoading, setIsLoading] = useState(false);

	const handleTrack = async () => {
		if (!trackingNumber.trim()) return;

		setIsLoading(true);
		try {
			const response = await fetch(
				`/api/orders/track?number=${trackingNumber}`
			);
			if (response.ok) {
				const data = await response.json();
				setOrderData(data.order);
			} else {
				setOrderData(null);
				alert("Order not found");
			}
		} catch (error) {
			alert("Failed to track order");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-12">
			<div className="container mx-auto px-4">
				<div className="max-w-3xl mx-auto">
					{/* Header */}
					<div className="text-center mb-8">
						<div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
							<Package className="w-8 h-8 text-primary" />
						</div>
						<h1 className="text-4xl font-bold mb-2">Track Your Order</h1>
						<p className="text-muted-foreground">
							Enter your order number to see real-time tracking information
						</p>
					</div>

					{/* Search Box */}
					<Card className="mb-8">
						<CardContent className="p-6">
							<div className="space-y-4">
								<div className="space-y-2">
									<Label htmlFor="tracking">Order Number</Label>
									<div className="flex gap-2">
										<Input
											id="tracking"
											placeholder="ORD-2024-0001"
											value={trackingNumber}
											onChange={(e) => setTrackingNumber(e.target.value)}
											onKeyPress={(e) => e.key === "Enter" && handleTrack()}
										/>
										<Button onClick={handleTrack} disabled={isLoading}>
											<Search className="w-4 h-4 mr-2" />
											{isLoading ? "Tracking..." : "Track"}
										</Button>
									</div>
								</div>
								<p className="text-sm text-muted-foreground">
									You can find your order number in the confirmation email
								</p>
							</div>
						</CardContent>
					</Card>

					{/* Tracking Results */}
					{orderData && (
						<>
							{/* Order Status */}
							<Card className="mb-6">
								<CardHeader>
									<CardTitle>Order Status</CardTitle>
								</CardHeader>
								<CardContent>
									<div className="flex items-center justify-between mb-4">
										<div>
											<p className="text-2xl font-bold">
												{orderData.orderNumber}
											</p>
											<p className="text-sm text-muted-foreground">
												Placed on {formatDateTime(orderData.createdAt)}
											</p>
										</div>
										<Badge className="text-lg px-4 py-2">
											{orderData.status}
										</Badge>
									</div>

									{/* Progress Timeline */}
									<div className="relative">
										<div className="absolute left-4 top-0 bottom-0 w-0.5 bg-muted" />
										<div className="space-y-6">
											<TrackingStep
												icon={CheckCircle}
												title="Order Confirmed"
												description="Your order has been received"
												completed
											/>
											<TrackingStep
												icon={Package}
												title="Processing"
												description="Your order is being prepared"
												completed={[
													"PROCESSING",
													"SHIPPED",
													"DELIVERED",
												].includes(orderData.status)}
											/>
											<TrackingStep
												icon={Truck}
												title="Shipped"
												description={
													orderData.shipping?.trackingNumber
														? `Tracking: ${orderData.shipping.trackingNumber}`
														: "Your order is on the way"
												}
												completed={["SHIPPED", "DELIVERED"].includes(
													orderData.status
												)}
											/>
											<TrackingStep
												icon={MapPin}
												title="Delivered"
												description="Order delivered to your address"
												completed={orderData.status === "DELIVERED"}
											/>
										</div>
									</div>
								</CardContent>
							</Card>

							{/* Shipping Details */}
							{orderData.shipping && (
								<Card>
									<CardHeader>
										<CardTitle>Shipping Details</CardTitle>
									</CardHeader>
									<CardContent className="space-y-3">
										<div>
											<Label className="text-muted-foreground">Carrier</Label>
											<p className="font-medium">
												{orderData.shipping.carrier}
											</p>
										</div>
										{orderData.shipping.trackingNumber && (
											<div>
												<Label className="text-muted-foreground">
													Tracking Number
												</Label>
												<p className="font-medium font-mono">
													{orderData.shipping.trackingNumber}
												</p>
											</div>
										)}
										{orderData.shipping.estimatedDelivery && (
											<div>
												<Label className="text-muted-foreground">
													Estimated Delivery
												</Label>
												<p className="font-medium">
													{formatDateTime(orderData.shipping.estimatedDelivery)}
												</p>
											</div>
										)}
									</CardContent>
								</Card>
							)}
						</>
					)}
				</div>
			</div>
		</div>
	);
}

function TrackingStep({
	icon: Icon,
	title,
	description,
	completed,
}: {
	icon: any;
	title: string;
	description: string;
	completed: boolean;
}) {
	return (
		<div className="relative flex gap-4">
			<div
				className={`relative z-10 flex items-center justify-center w-8 h-8 rounded-full ${
					completed
						? "bg-primary text-primary-foreground"
						: "bg-muted text-muted-foreground"
				}`}
			>
				<Icon className="w-4 h-4" />
			</div>
			<div className="flex-1 pb-8">
				<p
					className={`font-semibold ${
						completed ? "text-foreground" : "text-muted-foreground"
					}`}
				>
					{title}
				</p>
				<p className="text-sm text-muted-foreground">{description}</p>
			</div>
		</div>
	);
}
