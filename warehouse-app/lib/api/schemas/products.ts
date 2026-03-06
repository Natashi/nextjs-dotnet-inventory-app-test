import z from "zod";
import { httpDelete, httpGet, httpPost, httpPut } from "@/lib/http/http";
import { Stock } from "./stocks";

export interface Product {
	id: number;
	sku: string;
	
	name: string;
	description?: string;
	
	dateCreated: string; // ISO date string
	
	stocks?: Stock[];
}

export const searchProductsRequestSchema = z.object({
	name: z.string().max(512).optional(),
	sku: z.string().max(128).optional(),
});
export type SearchProductsRequest = z.infer<typeof searchProductsRequestSchema>;

export const createProductRequestSchema = z.object({
	sku: z.string().max(128),
	
	name: z.string().max(512),
	description: z.string().max(5000).optional(),
});
export type CreateProductRequest = z.infer<typeof createProductRequestSchema>;

export const editProductRequestSchema = z.object({
	sku: z.string().max(128).optional(),
	
	name: z.string().max(512).optional(),
	description: z.string().max(5000).optional(),
});
export type EditProductRequest = z.infer<typeof editProductRequestSchema>;

// --------------------------------------------------

export async function searchProducts(request: SearchProductsRequest) {
	return httpGet<Product[]>(`products`, request);
}

export async function getProductById(id: number) {
	return httpGet<Product>(`products/${id}`);
}

export async function createProduct(request: CreateProductRequest) {
	return httpPost<number>(`products`, request);
}

export async function editProductById(id: number, request: EditProductRequest) {
	return httpPut(`products/${id}`, request);
}

export async function deleteProductById(id: number) {
	return httpDelete(`products/${id}`);
}