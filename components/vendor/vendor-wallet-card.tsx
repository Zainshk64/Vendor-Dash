"use client";

import {useState} from "react";
import {useRouter} from "next/navigation";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import {Wallet, TrendingUp, Clock} from "lucide-react";
import {formatPrice} from "@/lib/utils";
import {useToast} from "@/components/ui/use-toast";

export function VendorWalletCard({vendor}: {vendor: any}) {
	const router = useRouter();
	const {toast} = useToast();
	const [showPayoutDialog, setShowPayoutDialog] = useState(false);
	const [payoutAmount, setPayoutAmount] = useState("");
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleRequestPayout = async () => {
		const amount = parseFloat(payoutAmount);

		if (!amount || amount <= 0) {
			toast({
				variant: "destructive",
				title: "Invalid amount",
				description: "Please enter a valid amount",
			});
			return;
		}

		if (amount > vendor.walletBalance) {
			toast({
				variant: "destructive",
				title: "Insufficient balance",
				description: "You don't have enough balance",
			});
			return;
		}

		setIsSubmitting(true);
		try {
			const response = await fetch("/api/vendor/payouts/request", {
				method: "POST",
				headers: {"Content-Type": "application/json"},
				body: JSON.stringify({amount}),
			});

			if (response.ok) {
				toast({
					title: "Payout requested",
					description: "Your payout request has been submitted for approval",
				});
				setShowPayoutDialog(false);
				setPayoutAmount("");
				router.refresh();
			} else {
				throw new Error("Failed to request payout");
			}
		} catch (error) {
			toast({
				variant: "destructive",
				title: "Error",
				description: "Failed to request payout",
			});
		} finally {
			setIsSubmitting(false);
		}
	};

	return (
		<>
			<div className="grid grid-cols-1 md:grid-cols-3 gap-6">
				<Card>
					<CardHeader>
						<CardTitle className="flex items-center gap-2 text-base">
							<Wallet className="w-5 h-5 text-green-600" />
							Available Balance
						</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-3xl font-bold text-green-600">
							{formatPrice(vendor.walletBalance)}
						</p>
						<Button
							className="w-full mt-4"
							onClick={() => setShowPayoutDialog(true)}
							disabled={vendor.walletBalance <= 0}
						>
							Request Payout
						</Button>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle className="flex items-center gap-2 text-base">
							<TrendingUp className="w-5 h-5 text-blue-600" />
							Total Earnings
						</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-3xl font-bold">
							{formatPrice(vendor.walletBalance + 10000)}
						</p>
						<p className="text-sm text-muted-foreground mt-2">
							Lifetime earnings
						</p>
					</CardContent>
				</Card>

				<Card>
					<CardHeader>
						<CardTitle className="flex items-center gap-2 text-base">
							<Clock className="w-5 h-5 text-orange-600" />
							Pending Payouts
						</CardTitle>
					</CardHeader>
					<CardContent>
						<p className="text-3xl font-bold">
							{
								vendor.payoutRequests.filter((p: any) => p.status === "PENDING")
									.length
							}
						</p>
						<p className="text-sm text-muted-foreground mt-2">
							Awaiting approval
						</p>
					</CardContent>
				</Card>
			</div>

			<Dialog open={showPayoutDialog} onOpenChange={setShowPayoutDialog}>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Request Payout</DialogTitle>
					</DialogHeader>
					<div className="space-y-4">
						<div>
							<Label>Available Balance</Label>
							<p className="text-2xl font-bold text-green-600">
								{formatPrice(vendor.walletBalance)}
							</p>
						</div>
						<div className="space-y-2">
							<Label htmlFor="amount">Payout Amount (SAR)</Label>
							<Input
								id="amount"
								type="number"
								placeholder="0.00"
								value={payoutAmount}
								onChange={(e) => setPayoutAmount(e.target.value)}
								max={vendor.walletBalance}
							/>
						</div>
						<Button
							className="w-full"
							onClick={handleRequestPayout}
							disabled={isSubmitting}
						>
							{isSubmitting ? "Submitting..." : "Submit Request"}
						</Button>
					</div>
				</DialogContent>
			</Dialog>
		</>
	);
}
