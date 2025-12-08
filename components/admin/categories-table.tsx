import {
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableHeader,
	TableRow,
} from "@/components/ui/table";
import {Card, CardContent} from "@/components/ui/card";
import {Badge} from "@/components/ui/badge";

export function CategoriesTable({categories}: {categories: any[]}) {
	return (
		<Card>
			<CardContent className="p-0">
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Category</TableHead>
							<TableHead>Products</TableHead>
							<TableHead>Commission Rate</TableHead>
							<TableHead>Status</TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{categories.map((category) => (
							<TableRow key={category.id}>
								<TableCell>
									<div className="flex items-center gap-3">
										{category.image && (
											<img
												src={category.image}
												alt={category.name}
												className="w-10 h-10 object-cover rounded"
											/>
										)}
										<div>
											<p className="font-medium">{category.name}</p>
											<p className="text-sm text-muted-foreground">
												{category.slug}
											</p>
										</div>
									</div>
								</TableCell>
								<TableCell>{category._count.products}</TableCell>
								<TableCell>
									{category.commissionRate
										? `${category.commissionRate}%`
										: "Default (10%)"}
								</TableCell>
								<TableCell>
									<Badge variant={category.isActive ? "default" : "secondary"}>
										{category.isActive ? "Active" : "Inactive"}
									</Badge>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</CardContent>
		</Card>
	);
}
