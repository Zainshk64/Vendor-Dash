import type {Metadata} from "next";
import {Inter} from "next/font/google";
import "./globals.css";
import {AuthProvider} from "@/components/providers/auth-provider";
import {QueryProvider} from "@/components/providers/query-provider";
import {Toaster} from "@/components/ui/toaster";
import Loader from "@/components/Loader";

const inter = Inter({subsets: ["latin"]});

export const metadata: Metadata = {
	title: "MarketPlace - Multi-Vendor Marketplace",
	description: "Discover amazing products from verified vendors",
	keywords: ["marketplace", "multi-vendor", "ecommerce", "shopping"],
};

export default function RootLayout({children}: {children: React.ReactNode}) {
	return (
		<html lang="en" suppressHydrationWarning>
			<head>
				{/* Meta Pixel Code */}
				{process.env.NEXT_PUBLIC_META_PIXEL_ID && (
					<script
						dangerouslySetInnerHTML={{
							__html: `
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${process.env.NEXT_PUBLIC_META_PIXEL_ID}');
                fbq('track', 'PageView');
              `,
						}}
					/>
				)}
				{/* Google Analytics */}
				{process.env.NEXT_PUBLIC_GA_ID && (
					<>
						<script
							async
							src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
						/>
						<script
							dangerouslySetInnerHTML={{
								__html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}');
                `,
							}}
						/>
					</>
				)}
			</head>
			<body className={inter.className}>
				<AuthProvider>
					<QueryProvider>
						<Loader/>
						{children}
						<Toaster />
					</QueryProvider>
				</AuthProvider>
			</body>
		</html>
	);
}
