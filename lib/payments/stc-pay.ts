interface STCPaymentParams {
	paymentId: string;
	amount: number;
	orderId: string;
	customerMobile: string;
}

interface PaymentResult {
	success: boolean;
	transactionId?: string;
	stcPayRef?: string;
	stcPayStatus?: string;
	response?: any;
	redirectUrl?: string;
}

export async function processSTCPayment(
	params: STCPaymentParams
): Promise<PaymentResult> {
	try {
		const apiUrl = process.env.STC_PAY_API_URL || "https://api.stcpay.com.sa";
		const apiKey = process.env.STC_PAY_API_KEY;
		const merchantId = process.env.STC_PAY_MERCHANT_ID;

		// For demo/hackathon - simulate success
		if (
			process.env.NODE_ENV === "development" ||
			process.env.DEMO_MODE === "true"
		) {
			return {
				success: true,
				transactionId: `STC-${Date.now()}`,
				stcPayRef: `REF-${Math.random().toString(36).substr(2, 9)}`,
				stcPayStatus: "PAID",
				response: {demo: true, message: "Demo payment successful"},
			};
		}

		// Real STC Pay integration
		const response = await fetch(`${apiUrl}/payment/create`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${apiKey}`,
			},
			body: JSON.stringify({
				merchant_id: merchantId,
				amount: params.amount,
				currency: "SAR",
				order_id: params.orderId,
				customer_mobile: params.customerMobile,
				callback_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/payments/callback/stc`,
				return_url: `${process.env.NEXT_PUBLIC_APP_URL}/orders/${params.orderId}/success`,
			}),
		});

		const data = await response.json();

		if (data.status === "success") {
			return {
				success: true,
				transactionId: data.transaction_id,
				stcPayRef: data.reference_id,
				stcPayStatus: data.payment_status,
				response: data,
				redirectUrl: data.payment_url,
			};
		}

		return {
			success: false,
			response: data,
		};
	} catch (error) {
		console.error("STC Pay error:", error);
		return {
			success: false,
			response: {error: error.message},
		};
	}
}
