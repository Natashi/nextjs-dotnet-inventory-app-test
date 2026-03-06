import { StringLike } from "../types";

export interface HttpResponseSuccess<T = void> {
	status: number;
	data: T;
}

export interface HttpResponseError {
	status: number;
	title: string;
	type?: string;
	detail?: string;
	instance?: string;

	[key: string]: unknown;
}

export type HttpResponse<T = void> =
	({ ok: true }  & HttpResponseSuccess<T>) |
	({ ok: false } & HttpResponseError);

export class HttpError extends Error implements HttpResponseError {
	status: number;
	title: string;
	type?: string;
	detail?: string;
	instance?: string;

	[key: string]: unknown;

	constructor(error: HttpResponseError) {
		super(`HTTP request failed: ${error.title} (status ${error.status})`);
		
		this.status = error.status;
		this.title = error.title;
		this.type = error.type;
		this.detail = error.detail;
		this.instance = error.instance;
	}
}

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
export type HttpRequestBody = object | FormData | File;
export type HttpQueryParams = Record<string, StringLike | null | undefined>;

export interface HttpRequestOptions {
	headers?: HeadersInit;
	body?: HttpRequestBody;
	signal?: AbortSignal;
	baseUrl?: string;

	/**
	 * Next.js fetch options
	 */
	next?: NextFetchRequestConfig;
	cache?: RequestCache;
}