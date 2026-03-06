import z from "zod";
import { httpGet, httpPost } from "@/lib/http/http";

export interface OrderHistory {
	orderId: number;
	datePurchase: string; // ISO date string

	productId: number;
	stockId: number;

	sku: string;
	name: string;

	amount: number;
	pricePerUnit: number;
}

export const checkoutRequestSchema = z.object({
	items: z.object({
		stockId: z.number(),
		amount: z.number().min(1),
	}).array().min(1),
});
export type CheckoutRequest = z.infer<typeof checkoutRequestSchema>;

// --------------------------------------------------

export async function checkout(request: CheckoutRequest) {
	return httpPost(`orders/checkout`, request);
}

export async function validateOrder(request: CheckoutRequest) {
	return httpPost(`orders/validate`, request);
}

export async function getOrderHistory() {
	return httpGet<OrderHistory[]>(`orders/history`);
}