import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import {StatusBadge} from "@/components/shared/status-badge";
import {formatPrice, formatDateTime} from "@/lib/utils";

export function PayoutHistory({payouts}: {payouts: any[]}) {
	return (
		<Card>
			<CardHeader>
				<CardTitle>Payout History</CardTitle>
			</CardHeader>
			<CardContent>
				{payouts.length > 0 ? (
					<Table>
						<TableHeader>
							<TableRow>
								<TableHead>Date</TableHead>
								<TableHead>Amount</TableHead>
								<TableHead>Status</TableHead>
								<TableHead>Notes</TableHead>
							</TableRow>
						</TableHeader>
						<TableBody>
							{payouts.map((payout) => (
								<TableRow key={payout.id}>
									<TableCell>{formatDateTime(payout.createdAt)}</TableCell>
									<TableCell className="font-semibold">
										{formatPrice(payout.amount)}
									</TableCell>
									<TableCell>
										<StatusBadge status={payout.status} />
									</TableCell>
									<TableCell className="text-sm text-muted-foreground">
										{payout.adminNote || "-"}
									</TableCell>
								</TableRow>
							))}
						</TableBody>
					</Table>
				) : (
					<p className="text-center text-muted-foreground py-8">
						No payout requests yet
					</p>
				)}
			</CardContent>
		</Card>
	);
}
