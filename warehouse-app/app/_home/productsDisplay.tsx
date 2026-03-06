"use client";

import { Badge } from "@/components/ui/badge";
import { Product } from "@/lib/api/schemas/products";
import { Stock } from "@/lib/api/schemas/stocks";
import { useRouter } from "next/navigation";

export default function ProductsDisplay({
	products
}: Readonly<{
	products: Product[],
}>) {
	const router = useRouter();
	
	const stocks = products.flatMap(
		p => p.stocks?.map(s => ({
			stock: s,
			product: p,
		})) ?? []
	);
	
	async function onProductClick(product: Product, stock: Stock) {
		router.push(`/item/${stock.id}`);
	}
	
	return (
		<div className="bg-card p-4 rounded-md shadow-md mb-6">
			<ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
				{stocks.map(({ stock, product }) => (
					<li key={stock.id} className="border rounded-md p-4 shadow-sm 
						flex flex-col gap-2
						bg-white hover:bg-slate-100
						cursor-pointer
						transition
					"
						onClick={() => onProductClick(product, stock)}
					>
						<Badge className="bg-blue-50 text-blue-700">
							{product.sku}
						</Badge>
						
						<div className="flex-1">
							<div className="text-lg font-semibold">
								{product.name}
							</div>
							<div className="text-sm text-muted-foreground">
								{stock.description}
							</div>
						</div>
						
						<div>
							<div className="text-md">
								${stock.pricePerUnit.toFixed(2)}
							</div>
							<div className="text-muted-foreground text-sm">
								{stock.amount} in stock
							</div>
						</div>
					</li>
				))}
			</ul>
		</div>
	);
}