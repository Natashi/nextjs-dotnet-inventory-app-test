import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function promiseFromValue<T>(value: T | Promise<T>): Promise<T> {
	if (value instanceof Promise) {
		return value;
	}
	else {
		return Promise.resolve(value);
	}
}

export function sleep(ms: number): Promise<void> {
	return new Promise(resolve => setTimeout(resolve, ms));
}

export function isServer(): boolean {
	return typeof window === "undefined";
}

export function copyToClipboard(text: string) {
	if (typeof navigator !== "undefined" && navigator.clipboard) {
		navigator.clipboard.writeText(text).catch((err) => {
			console.error("Failed to copy to clipboard:", err);
		});
	}
	else {
		console.warn("Clipboard API not available");
	}
}