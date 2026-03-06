import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { searchProducts, SearchProductsRequest } from "@/lib/api/schemas/products";
import { AlertCircleIcon } from "lucide-react";
import ProductsDisplay from "./productsDisplay";

export default async function ProductList({
	search,
}: Readonly<{
	search: SearchProductsRequest,
}>) {
	const res = await searchProducts(search);
	
	return (
		<>
			{res.ok ? (
				<ProductsDisplay products={res.data} />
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
