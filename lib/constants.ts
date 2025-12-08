export const APP_NAME = "MarketPlace";

export const ORDER_STATUSES = {
	PENDING: {label: "Pending", color: "bg-yellow-100 text-yellow-800"},
	CONFIRMED: {label: "Confirmed", color: "bg-blue-100 text-blue-800"},
	PROCESSING: {label: "Processing", color: "bg-purple-100 text-purple-800"},
	SHIPPED: {label: "Shipped", color: "bg-indigo-100 text-indigo-800"},
	DELIVERED: {label: "Delivered", color: "bg-green-100 text-green-800"},
	CANCELLED: {label: "Cancelled", color: "bg-red-100 text-red-800"},
	REFUNDED: {label: "Refunded", color: "bg-gray-100 text-gray-800"},
} as const;

export const PAYMENT_STATUSES = {
	PENDING: {label: "Pending", color: "bg-yellow-100 text-yellow-800"},
	COMPLETED: {label: "Completed", color: "bg-green-100 text-green-800"},
	FAILED: {label: "Failed", color: "bg-red-100 text-red-800"},
	REFUNDED: {label: "Refunded", color: "bg-gray-100 text-gray-800"},
} as const;

export const PAYOUT_STATUSES = {
	PENDING: {label: "Pending", color: "bg-yellow-100 text-yellow-800"},
	APPROVED: {label: "Approved", color: "bg-blue-100 text-blue-800"},
	REJECTED: {label: "Rejected", color: "bg-red-100 text-red-800"},
	COMPLETED: {label: "Completed", color: "bg-green-100 text-green-800"},
} as const;

export const SHIPPING_STATUSES = {
	PENDING: {label: "Pending", color: "bg-yellow-100 text-yellow-800"},
	PICKED_UP: {label: "Picked Up", color: "bg-blue-100 text-blue-800"},
	IN_TRANSIT: {label: "In Transit", color: "bg-purple-100 text-purple-800"},
	OUT_FOR_DELIVERY: {
		label: "Out for Delivery",
		color: "bg-indigo-100 text-indigo-800",
	},
	DELIVERED: {label: "Delivered", color: "bg-green-100 text-green-800"},
} as const;

export const DEFAULT_COMMISSION_RATE = 10;

export const CURRENCY = "SAR";

export const PAYMENT_GATEWAYS = [
	{
		id: "stc_pay",
		name: "STC Pay",
		description: "Fast and secure payment with STC Pay wallet",
		enabled: true,
		phase2: false,
		icon: "📱",
	},
	{
		id: "mada",
		name: "Mada",
		description: "Saudi local debit card payment",
		enabled: true,
		phase2: false,
		icon: "💳",
	},
	{
		id: "visa",
		name: "Visa/Mastercard",
		description: "International credit/debit cards",
		enabled: false,
		phase2: true,
		icon: "💳",
	},
	{
		id: "apple_pay",
		name: "Apple Pay",
		description: "Quick and secure checkout with Apple Pay",
		enabled: false,
		phase2: true,
		icon: "🍎",
	},
	{
		id: "cod",
		name: "Cash on Delivery",
		description: "Pay when you receive your order",
		enabled: true,
		phase2: false,
		icon: "💵",
	},
];

export const TAX_RATE = 0.15; // 15% VAT
export const DEFAULT_SHIPPING_COST = 25.0; // SAR

export const SHIPPING_CARRIERS = [
	{
		id: "jt_express",
		name: "J&T Express",
		logo: "/carriers/jt-express.png",
		enabled: true,
	},
	{
		id: "dhl",
		name: "DHL Express",
		logo: "/carriers/dhl.png",
		enabled: false,
		phase2: true,
	},
	{
		id: "aramex",
		name: "Aramex",
		logo: "/carriers/aramex.png",
		enabled: false,
		phase2: true,
	},
	{
		id: "smsa",
		name: "SMSA Express",
		logo: "/carriers/smsa.png",
		enabled: false,
		phase2: true,
	},
] as const;

export const CATEGORY_ICONS = {
	electronics: "Laptop",
	fashion: "Shirt",
	home: "Home",
	beauty: "Sparkles",
	sports: "Dumbbell",
	books: "BookOpen",
	toys: "Gamepad2",
	food: "UtensilsCrossed",
} as const;
