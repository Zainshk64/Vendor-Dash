import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import {Card, CardContent} from "@/components/ui/card";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {formatDate, getInitials} from "@/lib/utils";

export function CustomersTable({customers}: {customers: any[]}) {
	return (
		<Card>
			<CardContent className="p-0">
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Customer</TableHead>
							<TableHead>Email</TableHead>
							<TableHead>Phone</TableHead>
							<TableHead>Orders</TableHead>
							<TableHead>Joined</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{customers.map((customer) => (
							<TableRow key={customer.id}>
								<TableCell>
									<div className="flex items-center gap-3">
										<Avatar>
											<AvatarImage src={customer.avatar || ""} />
											<AvatarFallback>
												{getInitials(customer.name)}
											</AvatarFallback>
										</Avatar>
										<span className="font-medium">{customer.name}</span>
									</div>
								</TableCell>
								<TableCell>{customer.email}</TableCell>
								<TableCell>{customer.phone || "-"}</TableCell>
								<TableCell>{customer._count.orders}</TableCell>
								<TableCell className="text-sm text-muted-foreground">
									{formatDate(customer.createdAt)}
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</CardContent>
		</Card>
	);
}
