"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { checkout, CheckoutRequest, validateOrder } from "@/lib/api/schemas/orders";
import { CartItem } from "@/lib/stores/cart";
import { AlertCircleIcon, CircleCheckBigIcon, LogsIcon } from "lucide-react";
import Link from "next/link";

export default function CheckoutDialog({
	items,
	open,
	onOpenChange,
	onSuccess,
}: Readonly<{
	items: CartItem[],
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onSuccess?: () => void;
}>) {
	const router = useRouter();

	const [status, setStatus] = useState<"processing" | "error" | "success">("processing");
	const [error, setError] = useState<{
		title: string;
		detail: string;
	} | null>(null);

	const order = useMemo<CheckoutRequest>(() => ({
		items: items.map((item) => ({
			stockId: item.stockId,
			amount: item.quantity,
		})),
	}), [items]);

	useEffect(() => {
		if (!open || status !== "processing") return;

		let active = true;

		async function placeOrder() {
			if (order.items.length === 0) {
				if (!active) return;
				setStatus("error");
				setError({
					title: "Empty cart",
					detail: "Your cart is empty!",
				});
				return;
			}

			const validation = await validateOrder(order);
			if (!active) return;

			if (!validation.ok) {
				setStatus("error");
				setError({
					title: "Cannot proceed to checkout",
					detail: validation.title ?? "Unknown error",
				});
				return;
			}

			const result = await checkout(order);
			if (!active) return;

			if (!result.ok) {
				setStatus("error");
				setError({
					title: "Checkout failed",
					detail: result.title ?? "Unknown error",
				});
				return;
			}

			setStatus("success");
			onSuccess?.();
		}

		placeOrder();

		return () => {
			active = false;
		};
	}, [open, onOpenChange, onSuccess, order, router, status]);
	
	return (
		<Dialog open={open} onOpenChange={(nextOpen) => {
			if (status === "error") {
				onOpenChange(nextOpen);
			}
		}}>
			<DialogContent
				showCloseButton={false}
				onEscapeKeyDown={(event) => event.preventDefault()}
				onInteractOutside={(event) => event.preventDefault()}
				className="bg-card"
			>
				{status === "processing" &&
					<>
						<DialogHeader>
							<DialogTitle>Placing order</DialogTitle>
							<DialogDescription>
								We are confirming stock and submitting your order.
							</DialogDescription>
						</DialogHeader>
						
						<div className="flex items-center gap-2 text-slate-600">
							<Spinner className="size-5" />
							<p>Please wait while we validate and place your order...</p>
						</div>
					</>
				}
				
				{status === "error" && error && (
					<Alert variant="destructive" className="w-full alert-danger">
						<AlertCircleIcon />
						<AlertTitle>{error.title}</AlertTitle>
						<AlertDescription>{error.detail}</AlertDescription>
					</Alert>
				)}

				{status === "success" && (
					<div className="flex flex-col items-center justify-center gap-8">
						<div className="flex items-center gap-2 text-green-700">
							<CircleCheckBigIcon className="size-6" />
							<p className="text-lg font-semibold">
								Order placed successfully!
							</p>
						</div>
						
						<div>
							<Button size="sm" asChild>
								<Link href="/orders">
									<LogsIcon className="size-3" />
									View orders
								</Link>
							</Button>
						</div>
					</div>
				)}

				{status === "error" && (
					<DialogFooter>
						<Button onClick={() => onOpenChange(false)}>Close</Button>
					</DialogFooter>
				)}
			</DialogContent>
		</Dialog>
	);
}