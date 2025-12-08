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
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {MoreVertical, CheckCircle, XCircle, Eye} from "lucide-react";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {formatDate, getInitials} from "@/lib/utils";
import {useToast} from "@/components/ui/use-toast";
import Link from "next/link";

export function VendorsTable({vendors}: {vendors: any[]}) {
	const router = useRouter();
	const {toast} = useToast();

	const toggleVendorStatus = async (
		vendorId: string,
		currentStatus: boolean
	) => {
		try {
			const response = await fetch(`/api/admin/vendors/${vendorId}/toggle`, {
				method: "PUT",
				headers: {"Content-Type": "application/json"},
				body: JSON.stringify({isActive: !currentStatus}),
			});

			if (response.ok) {
				toast({
					title: "Status updated",
					description: `Vendor ${!currentStatus ? "activated" : "deactivated"}`,
				});
				router.refresh();
			}
		} catch (error) {
			toast({
				variant: "destructive",
				title: "Error",
				description: "Failed to update vendor status",
			});
		}
	};

	const toggleVerification = async (
		vendorId: string,
		currentStatus: boolean
	) => {
		try {
			const response = await fetch(`/api/admin/vendors/${vendorId}/verify`, {
				method: "PUT",
				headers: {"Content-Type": "application/json"},
				body: JSON.stringify({isVerified: !currentStatus}),
			});

			if (response.ok) {
				toast({
					title: "Verification updated",
					description: `Vendor ${!currentStatus ? "verified" : "unverified"}`,
				});
				router.refresh();
			}
		} catch (error) {
			toast({
				variant: "destructive",
				title: "Error",
				description: "Failed to update verification",
			});
		}
	};

	return (
		<Card>
			<CardContent className="p-0">
				<Table>
					<TableHeader>
						<TableRow>
							<TableHead>Vendor</TableHead>
							<TableHead>Contact</TableHead>
							<TableHead>Products</TableHead>
							<TableHead>Sales</TableHead>
							<TableHead>Rating</TableHead>
							<TableHead>Status</TableHead>
							<TableHead>Joined</TableHead>
							<TableHead className="w-[50px]"></TableHead>
						</TableRow>
					</TableHeader>
					<TableBody>
						{vendors.map((vendor) => (
							<TableRow key={vendor.id}>
								<TableCell>
									<div className="flex items-center gap-3">
										<Avatar>
											<AvatarImage src={vendor.logo || ""} />
											<AvatarFallback>
												{getInitials(vendor.storeName)}
											</AvatarFallback>
										</Avatar>
										<div>
											<p className="font-medium">{vendor.storeName}</p>
											<p className="text-sm text-muted-foreground">
												{vendor.user.name}
											</p>
										</div>
									</div>
								</TableCell>
								<TableCell>
									<div className="text-sm">
										<p>{vendor.user.email}</p>
										<p className="text-muted-foreground">{vendor.phone}</p>
									</div>
								</TableCell>
								<TableCell>{vendor._count.products}</TableCell>
								<TableCell>{vendor.totalSales}</TableCell>
								<TableCell>
									<div className="flex items-center gap-1">
										<span className="font-medium">
											{vendor.rating.toFixed(1)}
										</span>
										<span className="text-yellow-400">★</span>
									</div>
								</TableCell>
								<TableCell>
									<div className="space-y-1">
										<Badge variant={vendor.isActive ? "default" : "secondary"}>
											{vendor.isActive ? "Active" : "Inactive"}
										</Badge>
										{vendor.isVerified && (
											<Badge variant="secondary" className="ml-1">
												Verified
											</Badge>
										)}
									</div>
								</TableCell>
								<TableCell className="text-sm text-muted-foreground">
									{formatDate(vendor.createdAt)}
								</TableCell>
								<TableCell>
									<DropdownMenu>
										<DropdownMenuTrigger asChild>
											<Button variant="ghost" size="icon">
												<MoreVertical className="w-4 h-4" />
											</Button>
										</DropdownMenuTrigger>
										<DropdownMenuContent align="end">
											<DropdownMenuItem asChild>
												<Link href={`/vendors/${vendor.storeSlug}`}>
													<Eye className="w-4 h-4 mr-2" />
													View Store
												</Link>
											</DropdownMenuItem>
											<DropdownMenuItem
												onClick={() =>
													toggleVerification(vendor.id, vendor.isVerified)
												}
											>
												<CheckCircle className="w-4 h-4 mr-2" />
												{vendor.isVerified ? "Unverify" : "Verify"}
											</DropdownMenuItem>
											<DropdownMenuItem
												onClick={() =>
													toggleVendorStatus(vendor.id, vendor.isActive)
												}
											>
												<XCircle className="w-4 h-4 mr-2" />
												{vendor.isActive ? "Deactivate" : "Activate"}
											</DropdownMenuItem>
										</DropdownMenuContent>
									</DropdownMenu>
								</TableCell>
							</TableRow>
						))}
					</TableBody>
				</Table>
			</CardContent>
		</Card>
	);
}
