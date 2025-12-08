"use client";

import {useState} from "react";
import {useRouter} from "next/navigation";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {z} from "zod";
import {MapPin, CreditCard, Plus, Check, Loader2} from "lucide-react";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {Textarea} from "@/components/ui/textarea";
import {RadioGroup, RadioGroupItem} from "@/components/ui/radio-group";
import {Separator} from "@/components/ui/separator";
import {Badge} from "@/components/ui/badge";
import {useToast} from "@/components/ui/use-toast";
import {cn} from "@/lib/utils";
import {PAYMENT_GATEWAYS} from "@/lib/constants";

const addressSchema = z.object({
	name: z.string().min(2, "Name is required"),
	phone: z.string().min(10, "Valid phone number required"),
	street: z.string().min(5, "Street address is required"),
	city: z.string().min(2, "City is required"),
	state: z.string().optional(),
	country: z.string().min(2, "Country is required"),
	postalCode: z.string().min(4, "Postal code is required"),
});

type AddressFormData = z.infer<typeof addressSchema>;

interface CheckoutFormProps {
	addresses: any[];
	cartItems: any[];
	subtotal: number;
	shipping: number;
	tax: number;
	total: number;
}

export function CheckoutForm({
	addresses,
	cartItems,
	subtotal,
	shipping,
	tax,
	total,
}: CheckoutFormProps) {
	const router = useRouter();
	const {toast} = useToast();
	const [step, setStep] = useState<"address" | "payment">("address");
	const [selectedAddress, setSelectedAddress] = useState<string>(
		addresses.find((a) => a.isDefault)?.id || ""
	);
	const [showNewAddressForm, setShowNewAddressForm] = useState(
		addresses.length === 0
	);
	const [selectedPayment, setSelectedPayment] = useState("stc_pay");
	const [orderNotes, setOrderNotes] = useState("");
	const [isProcessing, setIsProcessing] = useState(false);

	const {
		register,
		handleSubmit,
		formState: {errors},
		reset,
	} = useForm<AddressFormData>({
		resolver: zodResolver(addressSchema),
		defaultValues: {
			country: "Saudi Arabia",
		},
	});

	const onSubmitAddress = async (data: AddressFormData) => {
		try {
			const response = await fetch("/api/addresses", {
				method: "POST",
				headers: {"Content-Type": "application/json"},
				body: JSON.stringify(data),
			});

			if (response.ok) {
				const newAddress = await response.json();
				setSelectedAddress(newAddress.address.id);
				setShowNewAddressForm(false);
				toast({
					title: "Address saved",
					description: "Your address has been saved successfully",
				});
				router.refresh();
			} else {
				throw new Error("Failed to save address");
			}
		} catch (error) {
			toast({
				variant: "destructive",
				title: "Error",
				description: "Failed to save address",
			});
		}
	};

	const handlePlaceOrder = async () => {
		if (!selectedAddress) {
			toast({
				variant: "destructive",
				title: "Address required",
				description: "Please select a delivery address",
			});
			return;
		}

		if (!selectedPayment) {
			toast({
				variant: "destructive",
				title: "Payment method required",
				description: "Please select a payment method",
			});
			return;
		}

		setIsProcessing(true);

		try {
			// Create order
			const orderResponse = await fetch("/api/orders/create", {
				method: "POST",
				headers: {"Content-Type": "application/json"},
				body: JSON.stringify({
					addressId: selectedAddress,
					paymentMethod: selectedPayment,
					notes: orderNotes,
					subtotal,
					shipping,
					tax,
					total,
				}),
			});

			if (!orderResponse.ok) {
				throw new Error("Failed to create order");
			}

			const {order} = await orderResponse.json();

			// Process payment
			const paymentResponse = await fetch("/api/payments/process", {
				method: "POST",
				headers: {"Content-Type": "application/json"},
				body: JSON.stringify({
					orderId: order.id,
					paymentMethod: selectedPayment,
					amount: total,
				}),
			});

			if (!paymentResponse.ok) {
				throw new Error("Payment failed");
			}

			const {success} = await paymentResponse.json();

			if (success) {
				// Redirect to success page
				router.push(`/orders/${order.orderNumber}/success`);
			}
		} catch (error) {
			toast({
				variant: "destructive",
				title: "Order failed",
				description: "Something went wrong. Please try again.",
			});
			setIsProcessing(false);
		}
	};

	return (
		<div className="space-y-6">
			{/* Step 1: Shipping Address */}
			<Card>
				<CardHeader>
					<CardTitle className="flex items-center gap-2">
						<div
							className={cn(
								"w-8 h-8 rounded-full flex items-center justify-center",
								step === "address" || selectedAddress
									? "bg-primary text-primary-foreground"
									: "bg-muted"
							)}
						>
							{selectedAddress ? (
								<Check className="w-5 h-5" />
							) : (
								<MapPin className="w-5 h-5" />
							)}
						</div>
						Shipping Address
					</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					{!showNewAddressForm && addresses.length > 0 && (
						<>
							<RadioGroup
								value={selectedAddress}
								onValueChange={setSelectedAddress}
							>
								{addresses.map((address) => (
									<div
										key={address.id}
										className={cn(
											"flex items-start space-x-3 p-4 rounded-lg border cursor-pointer transition-colors",
											selectedAddress === address.id
												? "border-primary bg-primary/5"
												: "hover:bg-muted/50"
										)}
									>
										<RadioGroupItem value={address.id} id={address.id} />
										<Label
											htmlFor={address.id}
											className="flex-1 cursor-pointer"
										>
											<div className="font-semibold">{address.name}</div>
											<div className="text-sm text-muted-foreground">
												{address.street}
											</div>
											<div className="text-sm text-muted-foreground">
												{address.city}, {address.state} {address.postalCode}
											</div>
											<div className="text-sm text-muted-foreground">
												{address.country}
											</div>
											<div className="text-sm text-muted-foreground">
												{address.phone}
											</div>
										</Label>
									</div>
								))}
							</RadioGroup>

							<Button
								variant="outline"
								className="w-full gap-2"
								onClick={() => setShowNewAddressForm(true)}
							>
								<Plus className="w-4 h-4" />
								Add New Address
							</Button>
						</>
					)}

					{showNewAddressForm && (
						<form
							onSubmit={handleSubmit(onSubmitAddress)}
							className="space-y-4"
						>
							<div className="grid grid-cols-2 gap-4">
								<div className="space-y-2">
									<Label htmlFor="name">Full Name *</Label>
									<Input
										id="name"
										{...register("name")}
										className={errors.name ? "border-destructive" : ""}
									/>
									{errors.name && (
										<p className="text-sm text-destructive">
											{errors.name.message}
										</p>
									)}
								</div>

								<div className="space-y-2">
									<Label htmlFor="phone">Phone Number *</Label>
									<Input
										id="phone"
										{...register("phone")}
										className={errors.phone ? "border-destructive" : ""}
									/>
									{errors.phone && (
										<p className="text-sm text-destructive">
											{errors.phone.message}
										</p>
									)}
								</div>
							</div>

							<div className="space-y-2">
								<Label htmlFor="street">Street Address *</Label>
								<Input
									id="street"
									{...register("street")}
									className={errors.street ? "border-destructive" : ""}
								/>
								{errors.street && (
									<p className="text-sm text-destructive">
										{errors.street.message}
									</p>
								)}
							</div>

							<div className="grid grid-cols-2 gap-4">
								<div className="space-y-2">
									<Label htmlFor="city">City *</Label>
									<Input
										id="city"
										{...register("city")}
										className={errors.city ? "border-destructive" : ""}
									/>
									{errors.city && (
										<p className="text-sm text-destructive">
											{errors.city.message}
										</p>
									)}
								</div>

								<div className="space-y-2">
									<Label htmlFor="state">State / Province</Label>
									<Input id="state" {...register("state")} />
								</div>
							</div>

							<div className="grid grid-cols-2 gap-4">
								<div className="space-y-2">
									<Label htmlFor="country">Country *</Label>
									<Input
										id="country"
										{...register("country")}
										className={errors.country ? "border-destructive" : ""}
									/>
									{errors.country && (
										<p className="text-sm text-destructive">
											{errors.country.message}
										</p>
									)}
								</div>

								<div className="space-y-2">
									<Label htmlFor="postalCode">Postal Code *</Label>
									<Input
										id="postalCode"
										{...register("postalCode")}
										className={errors.postalCode ? "border-destructive" : ""}
									/>
									{errors.postalCode && (
										<p className="text-sm text-destructive">
											{errors.postalCode.message}
										</p>
									)}
								</div>
							</div>

							<div className="flex gap-2">
								<Button type="submit" className="flex-1">
									Save Address
								</Button>
								{addresses.length > 0 && (
									<Button
										type="button"
										variant="outline"
										onClick={() => setShowNewAddressForm(false)}
									>
										Cancel
									</Button>
								)}
							</div>
						</form>
					)}

					{selectedAddress && !showNewAddressForm && (
						<Button className="w-full" onClick={() => setStep("payment")}>
							Continue to Payment
						</Button>
					)}
				</CardContent>
			</Card>

			{/* Step 2: Payment Method */}
			{selectedAddress && (
				<Card>
					<CardHeader>
						<CardTitle className="flex items-center gap-2">
							<div
								className={cn(
									"w-8 h-8 rounded-full flex items-center justify-center",
									step === "payment"
										? "bg-primary text-primary-foreground"
										: "bg-muted"
								)}
							>
								<CreditCard className="w-5 h-5" />
							</div>
							Payment Method
						</CardTitle>
					</CardHeader>
					<CardContent className="space-y-4">
						<RadioGroup
							value={selectedPayment}
							onValueChange={setSelectedPayment}
						>
							{PAYMENT_GATEWAYS.map((gateway) => (
								<div
									key={gateway.id}
									className={cn(
										"flex items-center space-x-3 p-4 rounded-lg border cursor-pointer transition-colors",
										!gateway.enabled && "opacity-50 cursor-not-allowed",
										selectedPayment === gateway.id && gateway.enabled
											? "border-primary bg-primary/5"
											: "hover:bg-muted/50"
									)}
								>
									<RadioGroupItem
										value={gateway.id}
										id={gateway.id}
										disabled={!gateway.enabled}
									/>
									<Label
										htmlFor={gateway.id}
										className="flex-1 cursor-pointer flex items-center justify-between"
									>
										<div>
											<div className="font-semibold">{gateway.name}</div>
											<div className="text-sm text-muted-foreground">
												{gateway.description}
											</div>
										</div>
										{gateway.phase2 && (
											<Badge variant="secondary">Coming Soon</Badge>
										)}
									</Label>
								</div>
							))}
						</RadioGroup>

						<Separator />

						{/* Order Notes */}
						<div className="space-y-2">
							<Label htmlFor="notes">Order Notes (Optional)</Label>
							<Textarea
								id="notes"
								placeholder="Special instructions for delivery..."
								rows={3}
								value={orderNotes}
								onChange={(e) => setOrderNotes(e.target.value)}
							/>
						</div>
					</CardContent>
				</Card>
			)}

			{/* Place Order Button */}
			{selectedAddress && selectedPayment && (
				<Card>
					<CardContent className="p-6">
						<Button
							onClick={handlePlaceOrder}
							disabled={isProcessing}
							className="w-full"
							size="lg"
						>
							{isProcessing ? (
								<>
									<Loader2 className="w-5 h-5 mr-2 animate-spin" />
									Processing Order...
								</>
							) : (
								<>Place Order</>
							)}
						</Button>
						<p className="text-xs text-center text-muted-foreground mt-4">
							By placing your order, you agree to our Terms & Conditions and
							Privacy Policy
						</p>
					</CardContent>
				</Card>
			)}
		</div>
	);
}
