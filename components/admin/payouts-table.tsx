"use client";

import {useState} from "react";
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
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import {Textarea} from "@/components/ui/textarea";
import {Label} from "@/components/ui/label";
import {formatPrice, formatDateTime} from "@/lib/utils";
import {useToast} from "@/components/ui/use-toast";
import {Check, X, Eye} from "lucide-react";

interface PayoutsTableProps {
	payouts: any[];
}

export function PayoutsTable({payouts}: PayoutsTableProps) {
	const router = useRouter();
	const {toast} = useToast();
	const [selectedPayout, setSelectedPayout] = useState<any | null>(null);
	const [processingPayout, setProcessingPayout] = useState<any | null>(null);
	const [adminNote, setAdminNote] = useState("");
	const [isProcessing, setIsProcessing] = useState(false);

	const handleProcessPayout = async (
		payoutId: string,
		status: "APPROVED" | "REJECTED"
	) => {
		setIsProcessing(true);
		try {
			const response = await fetch(`/api/admin/payouts/${payoutId}`, {
				method: "PUT",
				headers: {"Content-Type": "application/json"},
				body: JSON.stringify({status, adminNote}),
			});

			if (response.ok) {
				toast({
					title: `Payout ${status.toLowerCase()}`,
					description: `Payout request has been ${status.toLowerCase()}`,
				});
				setProcessingPayout(null);
				setAdminNote("");
				router.refresh();
			} else {
				throw new Error("Failed to process payout");
			}
		} catch (error) {
			toast({
				variant: "destructive",
				title: "Error",
				description: "Failed to process payout",
			});
		} finally {
			setIsProcessing(false);
		}
	};

	return (
		<>
			<Card>
				<CardContent className="p-0">
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>Vendor</TableHead>
								<TableHead>Amount</TableHead>
								<TableHead>Requested</TableHead>
								<TableHead>Status</TableHead>
								<TableHead>Bank Details</TableHead>
								<TableHead className="w-[120px]">Actions</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{payouts.map((payout) => (
								<TableRow key={payout.id}>
									<TableCell>
										<div>
											<p className="font-medium">{payout.vendor.storeName}</p>
											<p className="text-sm text-muted-foreground">
												{payout.vendor.user.email}
											</p>
										</div>
									</TableCell>
									<TableCell className="font-bold text-lg">
										{formatPrice(payout.amount)}
									</TableCell>
									<TableCell className="text-sm">
										{formatDateTime(payout.createdAt)}
									</TableCell>
									<TableCell>
										<Badge
											variant={
												payout.status === "PENDING"
													? "secondary"
													: payout.status === "APPROVED"
													? "default"
													: "destructive"
											}
										>
											{payout.status}
										</Badge>
									</TableCell>
									<TableCell>
										{payout.vendor.bankDetails ? (
											<Button
												variant="ghost"
												size="sm"
												onClick={() => setSelectedPayout(payout)}
											>
												<Eye className="w-4 h-4 mr-1" />
												View
											</Button>
										) : (
											<span className="text-sm text-muted-foreground">
												Not provided
											</span>
										)}
									</TableCell>
									<TableCell>
										{payout.status === "PENDING" && (
											<div className="flex gap-1">
												<Button
													size="sm"
													variant="default"
													onClick={() =>
														setProcessingPayout({...payout, action: "APPROVED"})
													}
												>
													<Check className="w-4 h-4" />
												</Button>
												<Button
													size="sm"
													variant="destructive"
													onClick={() =>
														setProcessingPayout({...payout, action: "REJECTED"})
													}
												>
													<X className="w-4 h-4" />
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

			{/* Bank Details Modal */}
			<Dialog
				open={!!selectedPayout}
				onOpenChange={() => setSelectedPayout(null)}
			>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>Bank Details</DialogTitle>
						<DialogDescription>
							{selectedPayout?.vendor.storeName}
						</DialogDescription>
					</DialogHeader>
					{selectedPayout?.vendor.bankDetails && (
						<div className="space-y-3">
							<div>
								<Label>Bank Name</Label>
								<p className="text-sm mt-1">
									{selectedPayout.vendor.bankDetails.bankName}
								</p>
							</div>
							<div>
								<Label>Account Name</Label>
								<p className="text-sm mt-1">
									{selectedPayout.vendor.bankDetails.accountName}
								</p>
							</div>
							<div>
								<Label>Account Number</Label>
								<p className="text-sm mt-1 font-mono">
									{selectedPayout.vendor.bankDetails.accountNumber}
								</p>
							</div>
							{selectedPayout.vendor.bankDetails.iban && (
								<div>
									<Label>IBAN</Label>
									<p className="text-sm mt-1 font-mono">
										{selectedPayout.vendor.bankDetails.iban}
									</p>
								</div>
							)}
						</div>
					)}
				</DialogContent>
			</Dialog>

			{/* Process Payout Modal */}
			<Dialog
				open={!!processingPayout}
				onOpenChange={() => {
					setProcessingPayout(null);
					setAdminNote("");
				}}
			>
				<DialogContent>
					<DialogHeader>
						<DialogTitle>
							{processingPayout?.action === "APPROVED" ? "Approve" : "Reject"}{" "}
							Payout
						</DialogTitle>
						<DialogDescription>
							{processingPayout?.vendor.storeName} -{" "}
							{formatPrice(processingPayout?.amount)}
						</DialogDescription>
					</DialogHeader>
					<div className="space-y-4">
						<div>
							<Label htmlFor="note">Admin Note (Optional)</Label>
							<Textarea
								id="note"
								placeholder="Add any notes about this payout..."
								value={adminNote}
								onChange={(e) => setAdminNote(e.target.value)}
								rows={3}
							/>
						</div>
					</div>
					<DialogFooter>
						<Button
							variant="outline"
							onClick={() => {
								setProcessingPayout(null);
								setAdminNote("");
							}}
						>
							Cancel
						</Button>
						<Button
							variant={
								processingPayout?.action === "APPROVED"
									? "default"
									: "destructive"
							}
							onClick={() =>
								processingPayout &&
								handleProcessPayout(
									processingPayout.id,
									processingPayout.action
								)
							}
							disabled={isProcessing}
						>
							{isProcessing
								? "Processing..."
								: processingPayout?.action === "APPROVED"
								? "Approve"
								: "Reject"}
						</Button>
					</DialogFooter>
				</DialogContent>
			</Dialog>
		</>
	);
}
