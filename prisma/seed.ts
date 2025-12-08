import {PrismaClient} from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
	// Check if already seeded
	const existingUsers = await prisma.user.count();
	if (existingUsers > 0) {
		console.log(
			"⚠️  Database already has data. Run 'npm run db:clear' first to reset."
		);
		console.log("   Or continue to run dev server with existing data.");
		return;
	}

	console.log("🗑️  Database is empty, proceeding with seed...");

	console.log("🌱 Starting database seed...");

	// Clear existing data
	console.log("🗑️  Clearing existing data...");
	await prisma.cartItem.deleteMany();
	await prisma.cart.deleteMany();
	await prisma.wishlist.deleteMany();
	await prisma.review.deleteMany();
	await prisma.shippingInfo.deleteMany();
	await prisma.transaction.deleteMany();
	await prisma.orderItem.deleteMany();
	await prisma.order.deleteMany();
	await prisma.address.deleteMany();
	await prisma.productVariant.deleteMany();
	await prisma.product.deleteMany();
	await prisma.payoutRequest.deleteMany();
	await prisma.bankDetails.deleteMany();
	await prisma.vendor.deleteMany();
	await prisma.category.deleteMany();
	await prisma.coupon.deleteMany();
	await prisma.banner.deleteMany();
	await prisma.settings.deleteMany();
	await prisma.user.deleteMany();

	// Create Users
	console.log("👤 Creating users...");
	const hashedPassword = await bcrypt.hash("password123", 12);

	const adminUser = await prisma.user.create({
		data: {
			name: "Admin User",
			email: "admin@demo.com",
			password: hashedPassword,
			role: "ADMIN",
			avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin",
		},
	});

	const vendor1User = await prisma.user.create({
		data: {
			name: "Sarah Johnson",
			email: "vendor1@demo.com",
			password: hashedPassword,
			role: "VENDOR",
			phone: "+966501234567",
			avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
		},
	});

	const vendor2User = await prisma.user.create({
		data: {
			name: "Mohammed Ahmed",
			email: "vendor2@demo.com",
			password: hashedPassword,
			role: "VENDOR",
			phone: "+966501234568",
			avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mohammed",
		},
	});

	const customer1 = await prisma.user.create({
		data: {
			name: "John Smith",
			email: "customer1@demo.com",
			password: hashedPassword,
			role: "CUSTOMER",
			phone: "+966501234569",
			avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
		},
	});

	const customer2 = await prisma.user.create({
		data: {
			name: "Emily Davis",
			email: "customer2@demo.com",
			password: hashedPassword,
			role: "CUSTOMER",
			phone: "+966501234570",
			avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
		},
	});

	// Create Vendors
	console.log("🏪 Creating vendors...");
	const vendor1 = await prisma.vendor.create({
		data: {
			userId: vendor1User.id,
			storeName: "TechHub Electronics",
			storeSlug: "techhub-electronics",
			description:
				"Your one-stop shop for the latest electronics and gadgets. We offer premium quality products with excellent customer service.",
			logo: "https://images.unsplash.com/photo-1593642532400-2682810df593?w=400&h=400&fit=crop",
			banner:
				"https://images.unsplash.com/photo-1593642532400-2682810df593?w=1200&h=400&fit=crop",
			phone: "+966501234567",
			email: "vendor1@demo.com",
			address: "123 Tech Street",
			city: "Riyadh",
			country: "Saudi Arabia",
			isVerified: true,
			isActive: true,
			commissionRate: 10,
			rating: 4.8,
			totalSales: 156,
			walletBalance: 45600.0,
		},
	});

	const vendor2 = await prisma.vendor.create({
		data: {
			userId: vendor2User.id,
			storeName: "Fashion Forward",
			storeSlug: "fashion-forward",
			description:
				"Trendy fashion for everyone. Discover the latest styles and timeless classics at unbeatable prices.",
			logo: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop",
			banner:
				"https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=400&fit=crop",
			phone: "+966501234568",
			email: "vendor2@demo.com",
			address: "456 Fashion Avenue",
			city: "Jeddah",
			country: "Saudi Arabia",
			isVerified: true,
			isActive: true,
			commissionRate: 12,
			rating: 4.6,
			totalSales: 243,
			walletBalance: 32400.0,
		},
	});

	// Create Bank Details
	await prisma.bankDetails.create({
		data: {
			vendorId: vendor1.id,
			bankName: "Al Rajhi Bank",
			accountName: "Sarah Johnson",
			accountNumber: "1234567890",
			iban: "SA0380000000608010167519",
		},
	});

	await prisma.bankDetails.create({
		data: {
			vendorId: vendor2.id,
			bankName: "Saudi National Bank",
			accountName: "Mohammed Ahmed",
			accountNumber: "0987654321",
			iban: "SA4420000001234567891234",
		},
	});

	// Create Categories
	console.log("📁 Creating categories...");
	const electronics = await prisma.category.create({
		data: {
			name: "Electronics",
			slug: "electronics",
			description: "Latest electronic devices and accessories",
			image:
				"https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop",
			icon: "Laptop",
			commissionRate: 8,
			isActive: true,
			sortOrder: 1,
		},
	});

	const fashion = await prisma.category.create({
		data: {
			name: "Fashion",
			slug: "fashion",
			description: "Trendy clothing and accessories",
			image:
				"https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=300&fit=crop",
			icon: "Shirt",
			commissionRate: 12,
			isActive: true,
			sortOrder: 2,
		},
	});

	const home = await prisma.category.create({
		data: {
			name: "Home & Living",
			slug: "home-living",
			description: "Everything for your home",
			image:
				"https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=400&h=300&fit=crop",
			icon: "Home",
			commissionRate: 10,
			isActive: true,
			sortOrder: 3,
		},
	});

	const beauty = await prisma.category.create({
		data: {
			name: "Beauty & Health",
			slug: "beauty-health",
			description: "Beauty and wellness products",
			image:
				"https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=400&h=300&fit=crop",
			icon: "Sparkles",
			commissionRate: 15,
			isActive: true,
			sortOrder: 4,
		},
	});

	const sports = await prisma.category.create({
		data: {
			name: "Sports & Outdoors",
			slug: "sports-outdoors",
			description: "Sports equipment and outdoor gear",
			image:
				"https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop",
			icon: "Dumbbell",
			commissionRate: 10,
			isActive: true,
			sortOrder: 5,
		},
	});

	// Create Products for Vendor 1 (Electronics)
	console.log("📦 Creating products...");
	const product1 = await prisma.product.create({
		data: {
			vendorId: vendor1.id,
			categoryId: electronics.id,
			name: "Wireless Bluetooth Headphones",
			slug: "wireless-bluetooth-headphones",
			description:
				"Premium wireless headphones with active noise cancellation, 30-hour battery life, and superior sound quality. Perfect for music lovers and professionals.",
			shortDescription:
				"Premium wireless headphones with ANC and 30-hour battery",
			price: 299.99,
			comparePrice: 399.99,
			costPrice: 150.0,
			sku: "WBH-001",
			quantity: 50,
			lowStockThreshold: 10,
			images: [
				"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&h=800&fit=crop",
				"https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&h=800&fit=crop",
				"https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=800&h=800&fit=crop",
			],
			thumbnail:
				"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop",
			isActive: true,
			isFeatured: true,
			rating: 4.7,
			reviewCount: 128,
			salesCount: 89,
			metaTitle: "Wireless Bluetooth Headphones - Premium Audio",
			metaDescription:
				"Shop premium wireless headphones with ANC. 30-hour battery, superior sound quality.",
		},
	});

	const product2 = await prisma.product.create({
		data: {
			vendorId: vendor1.id,
			categoryId: electronics.id,
			name: "Smart Watch Pro",
			slug: "smart-watch-pro",
			description:
				"Advanced smartwatch with fitness tracking, heart rate monitor, GPS, and smartphone notifications. Water-resistant up to 50m.",
			shortDescription: "Advanced smartwatch with fitness tracking and GPS",
			price: 249.99,
			comparePrice: 349.99,
			costPrice: 120.0,
			sku: "SWP-001",
			quantity: 35,
			images: [
				"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&h=800&fit=crop",
				"https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=800&h=800&fit=crop",
			],
			thumbnail:
				"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
			isActive: true,
			isFeatured: true,
			rating: 4.5,
			reviewCount: 96,
			salesCount: 67,
			metaTitle: "Smart Watch Pro - Fitness & Health Tracker",
			metaDescription:
				"Advanced smartwatch with GPS, heart rate monitor, and smartphone notifications.",
		},
	});

	const product3 = await prisma.product.create({
		data: {
			vendorId: vendor1.id,
			categoryId: electronics.id,
			name: "4K Webcam for Streaming",
			slug: "4k-webcam-streaming",
			description:
				"Professional 4K webcam with auto-focus, built-in microphone, and adjustable lighting. Perfect for streaming, video calls, and content creation.",
			shortDescription: "Professional 4K webcam with auto-focus and lighting",
			price: 179.99,
			comparePrice: 229.99,
			sku: "WC4K-001",
			quantity: 28,
			images: [
				"https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=800&h=800&fit=crop",
			],
			thumbnail:
				"https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=400&h=400&fit=crop",
			isActive: true,
			isFeatured: false,
			rating: 4.6,
			reviewCount: 54,
			salesCount: 43,
		},
	});

	// Create Products for Vendor 2 (Fashion)
	const product4 = await prisma.product.create({
		data: {
			vendorId: vendor2.id,
			categoryId: fashion.id,
			name: "Classic Leather Jacket",
			slug: "classic-leather-jacket",
			description:
				"Timeless leather jacket made from premium genuine leather. Features zippered pockets, quilted lining, and adjustable waist belt. Available in multiple sizes.",
			shortDescription: "Premium genuine leather jacket with quilted lining",
			price: 189.99,
			comparePrice: 299.99,
			costPrice: 95.0,
			sku: "CLJ-001",
			quantity: 42,
			images: [
				"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&h=800&fit=crop",
				"https://images.unsplash.com/photo-1593030668990-53034411a149?w=800&h=800&fit=crop",
			],
			thumbnail:
				"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop",
			isActive: true,
			isFeatured: true,
			rating: 4.8,
			reviewCount: 143,
			salesCount: 112,
			metaTitle: "Classic Leather Jacket - Premium Quality",
			metaDescription:
				"Shop our timeless leather jacket made from genuine leather. Multiple sizes available.",
		},
	});

	const product5 = await prisma.product.create({
		data: {
			vendorId: vendor2.id,
			categoryId: fashion.id,
			name: "Designer Sunglasses",
			slug: "designer-sunglasses",
			description:
				"Stylish designer sunglasses with UV400 protection. Lightweight frame with polarized lenses. Comes with protective case and cleaning cloth.",
			shortDescription: "Stylish sunglasses with UV400 protection",
			price: 79.99,
			comparePrice: 129.99,
			sku: "DS-001",
			quantity: 65,
			images: [
				"https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&h=800&fit=crop",
				"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&h=800&fit=crop",
			],
			thumbnail:
				"https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=400&fit=crop",
			isActive: true,
			isFeatured: true,
			rating: 4.4,
			reviewCount: 87,
			salesCount: 131,
		},
	});

	// Create Addresses
	console.log("📍 Creating addresses...");
	const address1 = await prisma.address.create({
		data: {
			userId: customer1.id,
			name: "John Smith",
			phone: "+966501234569",
			street: "Al Olaya Street, Building 45, Apt 12",
			city: "Riyadh",
			state: "Riyadh Province",
			country: "Saudi Arabia",
			postalCode: "11564",
			isDefault: true,
		},
	});

	const address2 = await prisma.address.create({
		data: {
			userId: customer2.id,
			name: "Emily Davis",
			phone: "+966501234570",
			street: "King Fahd Road, Tower 3, Floor 15",
			city: "Jeddah",
			state: "Makkah Province",
			country: "Saudi Arabia",
			postalCode: "23442",
			isDefault: true,
		},
	});

	// Create Orders
	console.log("🛒 Creating orders...");
	const order1 = await prisma.order.create({
		data: {
			orderNumber: "ORD-2024-0001",
			userId: customer1.id,
			addressId: address1.id,
			subtotal: 549.98,
			shippingCost: 25.0,
			tax: 41.25,
			discount: 0,
			total: 616.23,
			status: "DELIVERED",
			paymentStatus: "COMPLETED",
			paymentMethod: "STC Pay",
			paymentId: "STC-PAY-123456",
			items: {
				create: [
					{
						productId: product1.id,
						vendorId: vendor1.id,
						name: "Wireless Bluetooth Headphones",
						price: 299.99,
						quantity: 1,
						total: 299.99,
						commission: 24.0,
						vendorEarning: 275.99,
					},
					{
						productId: product2.id,
						vendorId: vendor1.id,
						name: "Smart Watch Pro",
						price: 249.99,
						quantity: 1,
						total: 249.99,
						commission: 20.0,
						vendorEarning: 229.99,
					},
				],
			},
			shipping: {
				create: {
					carrier: "J&T Express",
					trackingNumber: "JT2024010001",
					status: "DELIVERED",
					estimatedDelivery: new Date("2024-01-15"),
					shippedAt: new Date("2024-01-08"),
					deliveredAt: new Date("2024-01-12"),
					trackingUrl: "https://www.jtexpress.sa/track/JT2024010001",
					trackingHistory: {
						events: [
							{
								date: "2024-01-08T10:00:00Z",
								status: "PICKED_UP",
								location: "Riyadh Hub",
							},
							{
								date: "2024-01-09T14:30:00Z",
								status: "IN_TRANSIT",
								location: "Regional Distribution Center",
							},
							{
								date: "2024-01-12T09:15:00Z",
								status: "OUT_FOR_DELIVERY",
								location: "Local Delivery Station",
							},
							{
								date: "2024-01-12T16:45:00Z",
								status: "DELIVERED",
								location: "Customer Address",
							},
						],
					},
				},
			},
			transactions: {
				create: {
					amount: 616.23,
					currency: "SAR",
					paymentMethod: "STC Pay",
					paymentGateway: "stc_pay",
					gatewayTransactionId: "STC-PAY-123456",
					status: "COMPLETED",
					metadata: {
						customerPhone: "+966501234569",
					},
				},
			},
		},
	});

	const order2 = await prisma.order.create({
		data: {
			orderNumber: "ORD-2024-0002",
			userId: customer2.id,
			addressId: address2.id,
			subtotal: 269.98,
			shippingCost: 25.0,
			tax: 20.25,
			discount: 0,
			total: 315.23,
			status: "SHIPPED",
			paymentStatus: "COMPLETED",
			paymentMethod: "Mada",
			paymentId: "MADA-123457",
			items: {
				create: [
					{
						productId: product4.id,
						vendorId: vendor2.id,
						name: "Classic Leather Jacket",
						price: 189.99,
						quantity: 1,
						total: 189.99,
						commission: 22.8,
						vendorEarning: 167.19,
					},
					{
						productId: product5.id,
						vendorId: vendor2.id,
						name: "Designer Sunglasses",
						price: 79.99,
						quantity: 1,
						total: 79.99,
						commission: 9.6,
						vendorEarning: 70.39,
					},
				],
			},
			shipping: {
				create: {
					carrier: "J&T Express",
					trackingNumber: "JT2024010002",
					status: "IN_TRANSIT",
					estimatedDelivery: new Date("2024-01-20"),
					shippedAt: new Date("2024-01-14"),
					trackingUrl: "https://www.jtexpress.sa/track/JT2024010002",
					trackingHistory: {
						events: [
							{
								date: "2024-01-14T11:00:00Z",
								status: "PICKED_UP",
								location: "Jeddah Hub",
							},
							{
								date: "2024-01-15T15:30:00Z",
								status: "IN_TRANSIT",
								location: "Regional Distribution Center",
							},
						],
					},
				},
			},
			transactions: {
				create: {
					amount: 315.23,
					currency: "SAR",
					paymentMethod: "Mada",
					paymentGateway: "mada",
					gatewayTransactionId: "MADA-123457",
					status: "COMPLETED",
					metadata: {
						cardLast4: "4532",
					},
				},
			},
		},
	});

	const order3 = await prisma.order.create({
		data: {
			orderNumber: "ORD-2024-0003",
			userId: customer1.id,
			addressId: address1.id,
			subtotal: 179.99,
			shippingCost: 25.0,
			tax: 13.5,
			discount: 0,
			total: 218.49,
			status: "PROCESSING",
			paymentStatus: "COMPLETED",
			paymentMethod: "STC Pay",
			paymentId: "STC-PAY-123458",
			items: {
				create: [
					{
						productId: product3.id,
						vendorId: vendor1.id,
						name: "4K Webcam for Streaming",
						price: 179.99,
						quantity: 1,
						total: 179.99,
						commission: 14.4,
						vendorEarning: 165.59,
					},
				],
			},
			transactions: {
				create: {
					amount: 218.49,
					currency: "SAR",
					paymentMethod: "STC Pay",
					paymentGateway: "stc_pay",
					gatewayTransactionId: "STC-PAY-123458",
					status: "COMPLETED",
				},
			},
		},
	});

	// Create Reviews
	console.log("⭐ Creating reviews...");
	await prisma.review.create({
		data: {
			userId: customer1.id,
			productId: product1.id,
			rating: 5,
			title: "Excellent sound quality!",
			comment:
				"These headphones are amazing. The noise cancellation works perfectly and the battery lasts forever. Highly recommended!",
			isApproved: true,
		},
	});

	await prisma.review.create({
		data: {
			userId: customer2.id,
			productId: product2.id,
			rating: 4,
			title: "Great smartwatch",
			comment:
				"Very happy with this purchase. Tracks my workouts accurately and looks stylish. Battery life could be better though.",
			isApproved: true,
		},
	});

	await prisma.review.create({
		data: {
			userId: customer1.id,
			productId: product4.id,
			rating: 5,
			title: "Perfect leather jacket",
			comment:
				"The quality is outstanding. Fits perfectly and looks even better in person. Worth every penny!",
			isApproved: true,
		},
	});

	// Create Carts
	console.log("🛍️ Creating carts...");
	const cart1 = await prisma.cart.create({
		data: {
			userId: customer1.id,
			items: {
				create: [
					{
						productId: product5.id,
						quantity: 1,
					},
				],
			},
		},
	});

	// Create Wishlist
	console.log("❤️ Creating wishlists...");
	await prisma.wishlist.create({
		data: {
			userId: customer2.id,
			productId: product1.id,
		},
	});

	await prisma.wishlist.create({
		data: {
			userId: customer2.id,
			productId: product3.id,
		},
	});

	// Create Payout Requests
	console.log("💰 Creating payout requests...");
	await prisma.payoutRequest.create({
		data: {
			vendorId: vendor1.id,
			amount: 5000.0,
			status: "COMPLETED",
			processedAt: new Date("2024-01-10"),
		},
	});

	await prisma.payoutRequest.create({
		data: {
			vendorId: vendor1.id,
			amount: 3000.0,
			status: "PENDING",
		},
	});

	await prisma.payoutRequest.create({
		data: {
			vendorId: vendor2.id,
			amount: 2500.0,
			status: "APPROVED",
			adminNote: "Approved for processing",
		},
	});

	// Create Coupons
	console.log("🎫 Creating coupons...");
	await prisma.coupon.create({
		data: {
			code: "WELCOME10",
			description: "10% off for new customers",
			discountType: "percentage",
			discountValue: 10,
			minPurchase: 100,
			maxDiscount: 50,
			usageLimit: 100,
			usedCount: 23,
			startDate: new Date("2024-01-01"),
			endDate: new Date("2024-12-31"),
			isActive: true,
		},
	});

	await prisma.coupon.create({
		data: {
			code: "SAVE50",
			description: "50 SAR off on orders above 500 SAR",
			discountType: "fixed",
			discountValue: 50,
			minPurchase: 500,
			usageLimit: 50,
			usedCount: 12,
			startDate: new Date("2024-01-01"),
			endDate: new Date("2024-06-30"),
			isActive: true,
		},
	});

	await prisma.coupon.create({
		data: {
			code: "FASHION20",
			description: "20% off on fashion items",
			discountType: "percentage",
			discountValue: 20,
			minPurchase: 200,
			maxDiscount: 100,
			usageLimit: 200,
			usedCount: 45,
			isActive: true,
		},
	});

	// Create Banners
	console.log("🎨 Creating banners...");
	await prisma.banner.create({
		data: {
			title: "Summer Sale",
			subtitle: "Up to 50% off on selected items",
			image:
				"https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&h=400&fit=crop",
			link: "/categories/fashion",
			position: "home",
			sortOrder: 1,
			isActive: true,
			startDate: new Date("2024-01-01"),
			endDate: new Date("2024-03-31"),
		},
	});

	await prisma.banner.create({
		data: {
			title: "New Electronics Arrivals",
			subtitle: "Check out the latest gadgets",
			image:
				"https://images.unsplash.com/photo-1550009158-9ebf69173e03?w=1200&h=400&fit=crop",
			link: "/categories/electronics",
			position: "home",
			sortOrder: 2,
			isActive: true,
		},
	});

	await prisma.banner.create({
		data: {
			title: "Free Shipping",
			subtitle: "On orders over 200 SAR",
			image:
				"https://images.unsplash.com/photo-1586880244406-556ebe35f282?w=1200&h=400&fit=crop",
			link: "/products",
			position: "home",
			sortOrder: 3,
			isActive: true,
		},
	});

	// Create Settings
	console.log("⚙️ Creating settings...");
	await prisma.settings.create({
		data: {
			key: "general",
			value: {
				siteName: "MarketPlace",
				siteDescription: "Multi-Vendor Marketplace",
				currency: "SAR",
				timezone: "Asia/Riyadh",
				language: "en",
			},
		},
	});

	await prisma.settings.create({
		data: {
			key: "commission",
			value: {
				defaultRate: 10,
				enableCategoryRates: true,
			},
		},
	});

	await prisma.settings.create({
		data: {
			key: "shipping",
			value: {
				freeShippingThreshold: 200,
				defaultShippingCost: 25,
				estimatedDeliveryDays: 5,
			},
		},
	});

	await prisma.settings.create({
		data: {
			key: "payment",
			value: {
				enabledGateways: ["stc_pay", "mada"],
				sandboxMode: true,
			},
		},
	});

	console.log("✅ Database seeded successfully!");
	console.log("\n📊 Summary:");
	console.log(`- Users: ${await prisma.user.count()}`);
	console.log(`- Vendors: ${await prisma.vendor.count()}`);
	console.log(`- Categories: ${await prisma.category.count()}`);
	console.log(`- Products: ${await prisma.product.count()}`);
	console.log(`- Orders: ${await prisma.order.count()}`);
	console.log(`- Reviews: ${await prisma.review.count()}`);
	console.log(`- Coupons: ${await prisma.coupon.count()}`);
	console.log(`- Banners: ${await prisma.banner.count()}`);
	console.log("\n🔐 Demo Credentials:");
	console.log("Admin: admin@demo.com / password123");
	console.log("Vendor 1: vendor1@demo.com / password123");
	console.log("Vendor 2: vendor2@demo.com / password123");
	console.log("Customer 1: customer1@demo.com / password123");
	console.log("Customer 2: customer2@demo.com / password123");
}

main()
	.catch((e) => {
		console.error("❌ Error seeding database:", e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
