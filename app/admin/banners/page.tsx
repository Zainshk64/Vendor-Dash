import {PageHeader} from "@/components/shared/page-header";
import {Card, CardContent} from "@/components/ui/card";
import {Image} from "lucide-react";

export default function AdminBannersPage() {
	return (
		<div className="space-y-6">
			<PageHeader title="Banners" description="Manage homepage banners" />
			<Card>
				<CardContent className="p-12 text-center">
					<Image className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
					<p className="text-muted-foreground">Banner management coming soon</p>
				</CardContent>
			</Card>
		</div>
	);
}
