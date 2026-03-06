"use client";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Spinner } from "@/components/ui/spinner";
import { Product } from "@/lib/api/schemas/products";
import { getStockById, Stock } from "@/lib/api/schemas/stocks";
import { AlertCircleIcon, SquareArrowOutUpRightIcon } from "lucide-react";
import { useState, useEffect, use, useMemo } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import useCart from "@/lib/stores/cart";
import Link from "next/link";

export default function ItemViewPage({
	params,
}: {
	params: Promise<{ id: number }>
}) {
	const { id } = use(params);
	
	const cart = useCart();
	
	const [serverError, setServerError] = useState<{
		title: string;
		detail: string;
	} | null>(null);
	
	const [data, setData] = useState<{
		product: Product;
		stock: Stock;
	} | null>(null);
	useEffect(() => {
		getStockById(id).then((res) => {
			if (res.ok) {
				setData({
					product: res.data,
					stock: res.data.stocks![0],
				});
			}
			else {
				console.error(res);
				
				toast.error("Failed to load product data!");
				setServerError({
					title: "Failed to load product data",
					detail: res.title ?? "Unknown error",
				});
			}
		})
	}, [id]);
	
	const available = useMemo(() => data && data.stock.available && data.stock.amount > 0, [data]);
	
	function onAddToCart() {
		if (!data) return;
		
		cart.addItem({
			product: data.product,
			stock: data.stock,
			amount: 1,
		});
		
		toast.success("Added to cart!");
	}
	
	return (
		<div>
			{serverError && (
				<Alert
					variant="destructive"
					className="w-full mb-4 alert-danger"
				>
					<AlertCircleIcon />
					<AlertTitle>{serverError.title}</AlertTitle>
					<AlertDescription>{serverError.detail}</AlertDescription>
				</Alert>
			)}
			
			{data != null ? (
				<div className="w-full flex gap-4">
					{data.stock.thumbnailUrl && (
						// eslint-disable-next-line @next/next/no-img-element
						<img
							className="h-64 max-w-1/3 object-cover"
							src={data.stock.thumbnailUrl}
							alt={data.product.name}
						/>
					)}
					
					<div className="flex flex-col w-full">
						<div className="flex flex-col gap-2 mb-6">
							<div className="flex items-center gap-3">
								<h2 className="text-2xl font-bold">
									{data.product.name}
								</h2>
								
								<Badge className="bg-blue-50 text-blue-700">
									{data.product.sku}
								</Badge>
							</div>
							
							{data.product.description && (
								<p className="text-slate-400">
									{data.product.description}
								</p>
							)}
							{data.stock.description && (
								<p className="text-slate-400">
									{data.stock.description}
								</p>
							)}
						</div>
						
						<div className="flex flex-col gap-2">
							<p>Price: ${data.stock.pricePerUnit.toFixed(2)}</p>
							<p>In stock: {data.stock.amount}</p>
							<p>Available: {available ? "Yes" : "No"}</p>
						</div>
						
						<div className="flex-1"></div>
						
						{cart.isItemInCart(data.product.id, data.stock.id) ? (
							<div>
								<Separator className="mt-2 mb-4" />
								
								<div className="text-slate-600 mb-2">
									Item in cart!
								</div>
								<Button className="w-full md:w-auto" size="sm" asChild>
									<Link href="/cart">
										<SquareArrowOutUpRightIcon className="size-3" />
										Go to cart
									</Link>
								</Button>
							</div>
						) : (
							<>
								{available && (
									<div>
										<Separator className="mt-2 mb-4" />
										
										<Button className="w-full md:w-auto" onClick={onAddToCart}>
											Add to cart
										</Button>
									</div>
								)}
							</>
						)}
					</div>
				</div>
			) : (
				<div className="w-full h-40 flex items-center justify-center">
					<Spinner className="size-8" />
				</div>
			)}
		</div>
	);
}