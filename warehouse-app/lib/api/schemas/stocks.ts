import z from "zod";
import { httpDelete, httpGet, httpPost, httpPut } from "@/lib/http/http";
import { Product } from "./products";

export interface Stock {
	id: number;
	
	description?: string;
	thumbnailUrl?: string;
	
	amount: number;
	pricePerUnit: number;
	available: boolean;
	
	dateCreated: string; // ISO date string
}

export const createStockRequestSchema = z.object({
	description: z.string().max(5000).optional(),
	thumbnailUrl: z.string().max(512).optional(),
	
	amount: z.number().min(0),
	pricePerUnit: z.number().min(0),
	available: z.boolean().optional(),
});
export type CreateStockRequest = z.infer<typeof createStockRequestSchema>;

export const editStockRequestSchema = z.object({
	description: z.string().max(5000).optional(),
	thumbnailUrl: z.string().max(512).optional(),
	
	amount: z.number().min(0).optional(),
	pricePerUnit: z.number().min(0).optional(),
	available: z.boolean().optional(),
});
export type EditStockRequest = z.infer<typeof editStockRequestSchema>;

// --------------------------------------------------

export async function getProductStocks(productId: number) {
	return httpGet<Stock[]>(`products/${productId}/stocks`);
}

export async function getStock(productId: number, stockId: number) {
	return httpGet<Stock>(`products/${productId}/stocks/${stockId}`);
}

export async function getStockById(stockId: number) {
	return httpGet<Product>(`stocks/${stockId}`);
}

export async function createStock(productId: number, request: CreateStockRequest) {
	return httpPost<number>(`products/${productId}/stocks`, request);
}

export async function editStockById(productId: number, stockId: number, request: EditStockRequest) {
	return httpPut(`products/${productId}/stocks/${stockId}`, request);
}

export async function deleteStockById(productId: number, stockId: number) {
	return httpDelete(`products/${productId}/stocks/${stockId}`);
}