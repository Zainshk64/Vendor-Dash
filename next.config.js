/** @type {import('next').NextConfig} */
const nextConfig = {
	typescript: {
		// !! WARN !!
		// Dangerously allow production builds to successfully complete even if
		// your project has type errors.
		// !! WARN !!
		ignoreBuildErrors: true,
	},
	eslint: {
		// Warning: This allows production builds to successfully complete even if
		// your project has ESLint errors.
		ignoreDuringBuilds: true,
	},
	images: {
		domains: [
			"localhost",
			"res.cloudinary.com",
			"images.unsplash.com",
			"api.dicebear.com",
		],
		formats: ["image/avif", "image/webp"],
	},
	// Enable React strict mode
	reactStrictMode: true,
	// Optimize production builds
	swcMinify: true,
	// Add compression
	compress: true,
	// Cache optimization
	onDemandEntries: {
		maxInactiveAge: 60 * 1000,
		pagesBufferLength: 5,
	},
	// Headers for caching
	async headers() {
		return [
			{
				source: "/:all*(svg|jpg|jpeg|png|gif|webp|avif)",
				headers: [
					{
						key: "Cache-Control",
						value: "public, max-age=31536000, immutable",
					},
				],
			},
		];
	},
};

module.exports = nextConfig;
