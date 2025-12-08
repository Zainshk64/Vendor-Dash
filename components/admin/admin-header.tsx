"use client";

import {Bell, Search} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {UserMenu} from "@/components/layout/user-menu";

export function AdminHeader() {
	return (
		<header className="h-16 border-b bg-card px-6 flex items-center justify-between">
			<div className="flex-1 max-w-xl">
				<div className="relative">
					<Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
					<Input
						type="search"
						placeholder="Search orders, products, vendors..."
						className="pl-9"
					/>
				</div>
			</div>

			<div className="flex items-center gap-4">
				<Button variant="ghost" size="icon" className="relative">
					<Bell className="w-5 h-5" />
					<span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
				</Button>
				<UserMenu />
			</div>
		</header>
	);
}
