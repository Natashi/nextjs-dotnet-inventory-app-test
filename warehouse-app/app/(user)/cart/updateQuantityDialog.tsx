"use client";

import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { getStockById } from "@/lib/api/schemas/stocks";
import { CartItem } from "@/lib/stores/cart";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertCircleIcon } from "lucide-react";

async function fetchStockMax(stockId: number) {
	const response = await getStockById(stockId);
	if (!response.ok) {
		return {
			ok: false as const,
			error: response.title ?? "Failed to load stock",
		};
	}

	const stock = response.data.stocks?.[0];
	if (!stock) {
		return {
			ok: false as const,
			error: "Stock details are unavailable.",
		};
	}

	const maxQuantity = stock.available ? stock.amount : 0;
	return {
		ok: true as const,
		maxQuantity,
	};
}

export default function UpdateQuantityDialog({
	item,
	open,
	onOpenChange,
	onConfirm,
}: Readonly<{
	item: CartItem;
	open: boolean;
	onOpenChange: (open: boolean) => void;
	onConfirm: (stockId: number, quantity: number) => void;
}>) {
	const [error, setError] = useState<{
		title: string;
		detail: string;
	} | null>(null);
	
	const [quantityInput, setQuantityInput] = useState(item.quantity);
	const [maxQuantity, setMaxQuantity] = useState<number | undefined>(undefined);
	const [loadingStock, setLoadingStock] = useState(false);
	const [submitting, setSubmitting] = useState(false);

	useEffect(() => {
		if (!open) return;
		
		// eslint-disable-next-line react-hooks/set-state-in-effect
		setError(null);

		setQuantityInput(item.quantity);
		setLoadingStock(true);

		fetchStockMax(item.stockId).then((result) => {
			if (result.ok) {
				setMaxQuantity(result.maxQuantity);
			}
			else {
				setMaxQuantity(undefined);
				setError({
					title: "Failed to load stock",
					detail: result.error,
				});
			}
			setLoadingStock(false);
		});
	}, [item.quantity, item.stockId, open]);

	const parsedQuantity = useMemo(() => {
		const parsed = Number(quantityInput);
		if (!Number.isInteger(parsed)) return null;
		return parsed;
	}, [quantityInput]);

	async function handleConfirm() {
		setError(null);

		if (parsedQuantity == null || parsedQuantity <= 0) {
			setError({
				title: "Invalid quantity",
				detail: "Quantity must be a whole number greater than 0.",
			});
			return;
		}

		setSubmitting(true);

		const result = await fetchStockMax(item.stockId);
		if (!result.ok) {
			setSubmitting(false);
			setError({
				title: "Failed to validate stock quantity",
				detail: result.error,
			});
			return;
		}

		setMaxQuantity(result.maxQuantity);

		if (result.maxQuantity === 0) {
			setSubmitting(false);
			setError({
				title: "Out of stock",
				detail: "This item is currently out of stock",
			});
			return;
		}

		if (parsedQuantity > result.maxQuantity) {
			setSubmitting(false);
			setError({
				title: "Insufficient stock",
				detail: `Only ${result.maxQuantity} item(s) are available`,
			});
			return;
		}

		onConfirm(item.stockId, parsedQuantity);
		onOpenChange(false);
		setSubmitting(false);
		
		toast.success("Quantity updated!");
	}

	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent className="bg-card">
				<DialogHeader>
					<DialogTitle>Update quantity</DialogTitle>
					<DialogDescription>
						Adjust quantity for {item.name} ({item.sku}).
					</DialogDescription>
				</DialogHeader>
				
				{error && (
					<Alert
						variant="destructive"
						className="w-full mb-4 alert-danger"
					>
						<AlertCircleIcon />
						<AlertTitle>{error.title}</AlertTitle>
						<AlertDescription>{error.detail}</AlertDescription>
					</Alert>
				)}

				<div className="flex flex-col gap-2">
					<label className="text-sm font-medium" htmlFor={`qty-${item.stockId}`}>
						Quantity
					</label>
					<Input
						id={`qty-${item.stockId}`}
						type="number"
						min={1}
						step={1}
						max={maxQuantity}
						value={quantityInput}
						onChange={(e) => setQuantityInput(Number(e.target.value))}
						disabled={loadingStock || submitting}
					/>

					{loadingStock ? (
						<div className="text-sm text-slate-500 flex items-center gap-2">
							<Spinner className="size-4" />
							Loading stock...
						</div>
					) : (
						<div className="text-sm text-slate-500">
							{maxQuantity != null ? `Max available now: ${maxQuantity}` : "Unable to load stock."}
						</div>
					)}
				</div>

				<DialogFooter>
					<Button
						variant="outline"
						className="bg-white"
						onClick={() => onOpenChange(false)}
						disabled={submitting}
					>
						Cancel
					</Button>

					<Button
						onClick={handleConfirm}
						disabled={loadingStock || submitting}
					>
						{submitting && <Spinner className="size-4" />}
						Save
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
}