import { HttpMethod, HttpQueryParams, HttpRequestBody, HttpRequestOptions, HttpResponse, HttpResponseError } from "./types";

export const apiBaseUrl = "http://localhost:5031/api";

export function createQueryParams(params?: HttpQueryParams): string {
	if (!params)
		return '';
	
	const urlParams = new URLSearchParams();
	
	for (const [key, value] of Object.entries(params)) {
		if (value == null)
			continue;
		
		if (Array.isArray(value)) {
			// ASP.NET expects arrays to be formatted like this
			//    id=0&id=1&id=2
			
			value.forEach(x => urlParams.append(key, String(x)));
		}
		else {
			urlParams.append(key, String(value));
		}
	}
	
	return urlParams.size > 0 ? `?${urlParams.toString()}` : '';
}

export function createBody(body?: HttpRequestBody): {
	body?: BodyInit;
	headers?: HeadersInit;
} {
	if (!body) return {};

	if (body instanceof FormData) {
		return {
			body,
		};
	}
	else if (body instanceof File) {
		const form = new FormData();
		
		form.append("file", body);
		
		return {
			body: form,
		};
	}
	else {
		return {
			body: JSON.stringify(body),
			headers: {
				"Content-Type": "application/json",
			},
		};
	}
}

export async function http<T>(
	method: HttpMethod,
	url: string,
	body?: HttpRequestBody,
	queryParams?: HttpQueryParams,
	options: HttpRequestOptions = {},
): Promise<HttpResponse<T>> {
	const baseUrl = options.baseUrl ?? apiBaseUrl;
	const reqUrl = `${baseUrl}/${url}${createQueryParams(queryParams)}`;
	
	const parsedBody = createBody(body);

	const headers = new Headers({
		...parsedBody.headers,
		...options.headers
	});

	try {
		const response = await fetch(reqUrl, {
			method,
			headers,
			body: parsedBody.body,
			cache: options.cache,
			next: options.next,
			signal: options.signal,
		});
		
		const responseData = await response.json().catch(() => undefined);
		
		if (response.ok) {
			return {
				ok: true,
				status: response.status,
				data: responseData as T,
			};
		}
		else {
			const errorData = responseData as HttpResponseError;
			return {
				ok: false,
				...errorData,
			};
		}
	}
	catch (error) {
		console.error("Unknown fetch error: ", error);
		
		return {
			ok: false,
			status: 0,
			title: "Unknown fetch error",
			detail: (error as Error).message || "Unknown error",
			
			'error': error,
		};
	}
};

export function httpGet<T = void>(
	url: string,
	queryParams?: HttpQueryParams,
	options: HttpRequestOptions = {},
): Promise<HttpResponse<T>> {
	return http('GET', url, undefined, queryParams, options);
}

export function httpPost<T = void>(
	url: string,
	body?: HttpRequestBody,
	queryParams?: HttpQueryParams,
	options: HttpRequestOptions = {}
): Promise<HttpResponse<T>> {
	return http('POST', url, body, queryParams, options);
}

export function httpPut<T = void>(
	url: string,
	body?: HttpRequestBody,
	queryParams?: HttpQueryParams,
	options: HttpRequestOptions = {}
): Promise<HttpResponse<T>> {
	return http('PUT', url, body, queryParams, options);
}

export function httpDelete<T = void>(
	url: string,
	queryParams?: HttpQueryParams,
	options: HttpRequestOptions = {}
): Promise<HttpResponse<T>> {
	return http('DELETE', url, undefined, queryParams, options);
}