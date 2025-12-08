import {PageHeader} from "@/components/shared/page-header";
import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card";
import {Settings as SettingsIcon} from "lucide-react";

export default function AdminSettingsPage() {
	return (
		<div className="space-y-6">
			<PageHeader title="Settings" description="Platform configuration" />
			<Card>
				<CardHeader>
					<CardTitle className="flex items-center gap-2">
						<SettingsIcon className="w-5 h-5" />
						General Settings
					</CardTitle>
				</CardHeader>
				<CardContent>
					<p className="text-muted-foreground">Settings panel coming soon</p>
				</CardContent>
			</Card>
		</div>
	);
}
