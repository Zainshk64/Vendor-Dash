import {Suspense} from "react";
import LoginClient from "./login-client";

export default function LoginPage() {
	return (
		<Suspense fallback={<LoginSkeleton />}>
			<LoginClient />
		</Suspense>
	);
}

function LoginSkeleton() {
	return (
		<div className="min-h-screen flex items-center justify-center">
			<div className="w-full max-w-md space-y-8 p-8">
				<div className="space-y-6">
					<div className="h-12 bg-muted rounded animate-pulse" />
					<div className="h-12 bg-muted rounded animate-pulse" />
					<div className="h-12 bg-muted rounded animate-pulse" />
				</div>
			</div>
		</div>
	);
}
