import { Spinner } from "@/components/ui/spinner";
import { Suspense } from "react";
import OrdersListLoad from "./orderListLoad";

export default function OrdersPage() {
	return (
		<>
			<h2 className="text-xl font-semibold mb-6">My orders</h2>
			
			<Suspense fallback={
				<div className="w-full flex items-center justify-center py-6">
					<Spinner className="size-8" />
				</div>
			}>
				<OrdersListLoad />
			</Suspense>
		</>
	);
}