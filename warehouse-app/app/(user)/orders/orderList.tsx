"use client";

import { Badge } from "@/components/ui/badge";
import { OrderHistory } from "@/lib/api/schemas/orders";
import { useRouter } from "next/navigation";

export default function OrderList({
	orders
}: Readonly<{
	orders: OrderHistory[],
}>) {
	const router = useRouter();
	
	function onItemClick(stockId: number) {
		router.push(`/item/${stockId}`);
	}
	
	return (
		<ul className="flex flex-col gap-4">
			{orders.map((order, index) => (
				<li key={index} className="border rounded-md p-4 shadow-sm 
					flex flex-col gap-2
					bg-white hover:bg-slate-100
					cursor-pointer
					transition
				"
					onClick={() => onItemClick(order.stockId)}
				>
					<div className="flex items-center gap-3">
						<h2 className="text-2xl font-bold">
							{order.name}
						</h2>
						
						<Badge className="bg-blue-50 text-blue-700">
							{order.sku}
						</Badge>
					</div>
					
					<div>
						<div className="text-muted-foreground text-md">
							Amount: {order.amount}
						</div>
						<div className="text-muted-foreground text-sm">
							Price per unit: ${order.pricePerUnit.toFixed(2)}
						</div>
						<div className="text-muted-foreground text-sm">
							Total: ${(order.amount * order.pricePerUnit).toFixed(2)}
						</div>
						<div className="text-muted-foreground text-sm">
							Ordered at: {new Date(order.datePurchase).toLocaleString()}
						</div>
					</div>
				</li>
			))}
		</ul>
	);
}