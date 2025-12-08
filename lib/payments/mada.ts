interface MadaPaymentParams {
	paymentId: string;
	amount: number;
	orderId: string;
}

interface PaymentResult {
	success: boolean;
	transactionId?: string;
	response?: any;
	redirectUrl?: string;
}

export async function processMadaPayment(
	params: MadaPaymentParams
): Promise<PaymentResult> {
	try {
		// For demo/hackathon - simulate success
		if (
			process.env.NODE_ENV === "development" ||
			process.env.DEMO_MODE === "true"
		) {
			return {
				success: true,
				transactionId: `MADA-${Date.now()}`,
				response: {demo: true, message: "Demo payment successful"},
			};
		}

		// Real Mada integration (typically through payment gateway like HyperPay, Moyasar, etc.)
		const apiUrl = process.env.MADA_GATEWAY_URL;
		const apiKey = process.env.MADA_API_KEY;

		const response = await fetch(`${apiUrl}/checkout`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				Authorization: `Bearer ${apiKey}`,
			},
			body: JSON.stringify({
				amount: params.amount,
				currency: "SAR",
				description: `Order ${params.orderId}`,
				callback_url: `${process.env.NEXT_PUBLIC_APP_URL}/api/payments/callback/mada`,
				source: {
					type: "mada",
				},
			}),
		});

		const data = await response.json();

		if (data.status === "initiated") {
			return {
				success: true,
				transactionId: data.id,
				response: data,
				redirectUrl: data.transaction_url,
			};
		}

		return {
			success: false,
			response: data,
		};
	} catch (error) {
		console.error("Mada payment error:", error);
		return {
			success: false,
			response: {error: error.message},
		};
	}
}
