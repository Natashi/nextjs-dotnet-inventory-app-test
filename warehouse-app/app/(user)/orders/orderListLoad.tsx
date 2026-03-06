import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { getOrderHistory } from "@/lib/api/schemas/orders";
import { AlertCircleIcon } from "lucide-react";
import OrderList from "./orderList";

export default async function OrdersListLoad() {
	const res = await getOrderHistory();
	
	return (
		<>
			{res.ok ? (
				<OrderList orders={res.data} />
			) : (
				<Alert
					variant="destructive"
					className="w-full mb-4 alert-danger"
				>
					<AlertCircleIcon />
					<AlertTitle>{res.title}</AlertTitle>
					<AlertDescription>{res.detail}</AlertDescription>
				</Alert>
			)}
		</>
	);
}