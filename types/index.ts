import {User, Vendor, Product, Order, Category} from "@prisma/client";

// Extend NextAuth types
declare module "next-auth" {
	interface Session {
		user: {
			id: string;
			name: string;
			email: string;
			role: string;
			avatar?: string | null;
			vendorId?: string | null;
		};
	}

	interface User {
		id: string;
		role: string;
		vendorId?: string | null;
	}
}

declare module "next-auth/jwt" {
	interface JWT {
		id: string;
		role: string;
		vendorId?: string | null;
	}
}

// API Response types
export interface ApiResponse<T = any> {
	success: boolean;
	data?: T;
	error?: string;
	message?: string;
}

// Extended types with relations
export type VendorWithUser = Vendor & {
	user: User;
};

export type ProductWithDetails = Product & {
	vendor: Vendor;
	category: Category;
};

export type OrderWithDetails = Order & {
	items: OrderItemWithProduct[];
	user: User;
	shipping?: ShippingInfo | null;
};

export type OrderItemWithProduct = {
	id: string;
	orderId: string;
	productId: string;
	vendorId: string;
	name: string;
	price: number;
	quantity: number;
	total: number;
	commission: number;
	vendorEarning: number;
	product: Product;
	vendor: Vendor;
};

export type ShippingInfo = {
	id: string;
	orderId: string;
	carrier: string;
	trackingNumber: string | null;
	status: string;
	estimatedDelivery: Date | null;
	shippedAt: Date | null;
	deliveredAt: Date | null;
	trackingUrl: string | null;
	trackingHistory: any;
};

// Form types
export interface LoginFormData {
	email: string;
	password: string;
}

export interface RegisterFormData {
	name: string;
	email: string;
	password: string;
	confirmPassword: string;
	role: "CUSTOMER" | "VENDOR";
	storeName?: string;
}

export interface VendorFormData {
	storeName: string;
	description?: string;
	phone?: string;
	email?: string;
	address?: string;
	city?: string;
	country?: string;
}

export interface ProductFormData {
	name: string;
	description?: string;
	shortDescription?: string;
	categoryId: string;
	price: number;
	comparePrice?: number;
	costPrice?: number;
	sku?: string;
	quantity: number;
	images: string[];
	isActive: boolean;
	isFeatured: boolean;
}

export interface AddressFormData {
	name: string;
	phone: string;
	street: string;
	city: string;
	state?: string;
	country: string;
	postalCode: string;
	isDefault?: boolean;
}

// Dashboard Stats
export interface AdminStats {
	totalRevenue: number;
	totalOrders: number;
	totalVendors: number;
	totalCustomers: number;
	totalProducts: number;
	pendingPayouts: number;
	recentOrders: OrderWithDetails[];
	topVendors: VendorWithStats[];
	revenueChart: ChartData[];
}

export interface VendorStats {
	totalRevenue: number;
	totalOrders: number;
	totalProducts: number;
	walletBalance: number;
	pendingOrders: number;
	recentOrders: OrderWithDetails[];
	topProducts: ProductWithDetails[];
	revenueChart: ChartData[];
}

export interface VendorWithStats extends Vendor {
	totalSales: number;
	totalRevenue: number;
	productCount: number;
}

export interface ChartData {
	date: string;
	value: number;
}

// Cart types
export interface CartItem {
	id: string;
	productId: string;
	quantity: number;
	product: ProductWithDetails;
}

export interface Cart {
	items: CartItem[];
	subtotal: number;
	shipping: number;
	tax: number;
	discount: number;
	total: number;
}
