"use client";

import {useState} from "react";
import {useRouter, useSearchParams} from "next/navigation";
import {signIn} from "next-auth/react";
import Link from "next/link";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {z} from "zod";
import {Eye, EyeOff, Loader2, ShoppingBag} from "lucide-react";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {useToast} from "@/components/ui/use-toast";

const loginSchema = z.object({
	email: z.string().email("Invalid email address"),
	password: z.string().min(6, "Password must be at least 6 characters"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginClient() {
	const router = useRouter();
	const searchParams = useSearchParams();
	const {toast} = useToast();
	const [showPassword, setShowPassword] = useState(false);
	const [isLoading, setIsLoading] = useState(false);

	const callbackUrl = searchParams.get("callbackUrl") || "/";

	const {
		register,
		handleSubmit,
		formState: {errors},
	} = useForm<LoginFormData>({
		resolver: zodResolver(loginSchema),
	});

	const onSubmit = async (data: LoginFormData) => {
		setIsLoading(true);
		try {
			const result = await signIn("credentials", {
				email: data.email,
				password: data.password,
				redirect: false,
			});

			if (result?.error) {
				toast({
					variant: "destructive",
					title: "Login Failed",
					description: "Invalid email or password",
				});
			} else {
				toast({
					title: "Welcome back!",
					description: "You have successfully logged in",
				});
				router.push(callbackUrl);
				router.refresh();
			}
		} catch (error) {
			toast({
				variant: "destructive",
				title: "Error",
				description: "Something went wrong. Please try again.",
			});
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="min-h-screen flex">
			{/* Left Panel - Form */}
			<div className="flex-1 flex items-center justify-center p-8">
				<div className="w-full max-w-md space-y-8">
					<div className="text-center">
						<Link href="/" className="inline-flex items-center gap-2 mb-8">
							<div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
								<ShoppingBag className="w-6 h-6 text-white" />
							</div>
							<span className="text-2xl font-bold">MarketPlace</span>
						</Link>
						<h1 className="text-3xl font-bold">Welcome back</h1>
						<p className="text-muted-foreground mt-2">
							Enter your credentials to access your account
						</p>
					</div>

					<form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
						<div className="space-y-2">
							<Label htmlFor="email">Email</Label>
							<Input
								id="email"
								type="email"
								placeholder="name@example.com"
								{...register("email")}
								className={errors.email ? "border-destructive" : ""}
							/>
							{errors.email && (
								<p className="text-sm text-destructive">
									{errors.email.message}
								</p>
							)}
						</div>

						<div className="space-y-2">
							<div className="flex items-center justify-between">
								<Label htmlFor="password">Password</Label>
								<Link
									href="/forgot-password"
									className="text-sm text-primary hover:underline"
								>
									Forgot password?
								</Link>
							</div>
							<div className="relative">
								<Input
									id="password"
									type={showPassword ? "text" : "password"}
									placeholder="Enter your password"
									{...register("password")}
									className={errors.password ? "border-destructive" : ""}
								/>
								<button
									type="button"
									onClick={() => setShowPassword(!showPassword)}
									className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
								>
									{showPassword ? (
										<EyeOff className="w-4 h-4" />
									) : (
										<Eye className="w-4 h-4" />
									)}
								</button>
							</div>
							{errors.password && (
								<p className="text-sm text-destructive">
									{errors.password.message}
								</p>
							)}
						</div>

						<Button type="submit" className="w-full" disabled={isLoading}>
							{isLoading ? (
								<>
									<Loader2 className="w-4 h-4 mr-2 animate-spin" />
									Signing in...
								</>
							) : (
								"Sign in"
							)}
						</Button>
					</form>

					{/* Demo Credentials */}
					<div className="bg-muted/50 rounded-lg p-4 space-y-2">
						<p className="text-sm font-medium text-center">Demo Credentials</p>
						<div className="grid grid-cols-2 gap-2 text-xs">
							<div className="bg-background rounded p-2">
								<p className="font-medium">Admin</p>
								<p className="text-muted-foreground">admin@demo.com</p>
								<p className="text-muted-foreground">password123</p>
							</div>
							<div className="bg-background rounded p-2">
								<p className="font-medium">Vendor</p>
								<p className="text-muted-foreground">vendor@demo.com</p>
								<p className="text-muted-foreground">password123</p>
							</div>
						</div>
					</div>

					<p className="text-center text-sm text-muted-foreground">
						Don't have an account?{" "}
						<Link href="/register" className="text-primary hover:underline">
							Create account
						</Link>
					</p>
				</div>
			</div>

			{/* Right Panel - Branding */}
			<div className="hidden lg:flex flex-1 gradient-primary items-center justify-center p-8">
				<div className="max-w-md text-white text-center">
					<h2 className="text-4xl font-bold mb-4">
						Start selling with MarketPlace
					</h2>
					<p className="text-white/80 text-lg">
						Join thousands of vendors and reach millions of customers. Our
						platform provides everything you need to grow your business.
					</p>
					<div className="mt-8 grid grid-cols-3 gap-4">
						<div className="bg-white/10 rounded-lg p-4">
							<p className="text-3xl font-bold">10K+</p>
							<p className="text-sm text-white/70">Products</p>
						</div>
						<div className="bg-white/10 rounded-lg p-4">
							<p className="text-3xl font-bold">500+</p>
							<p className="text-sm text-white/70">Vendors</p>
						</div>
						<div className="bg-white/10 rounded-lg p-4">
							<p className="text-3xl font-bold">50K+</p>
							<p className="text-sm text-white/70">Customers</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
