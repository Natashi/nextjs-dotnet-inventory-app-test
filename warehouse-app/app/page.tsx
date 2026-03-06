import { Suspense } from "react";
import { Spinner } from "@/components/ui/spinner";
import { SearchProductsRequest } from "@/lib/api/schemas/products";
import ProductSearch from "./_home/productSearch";
import ProductList from "./_home/productList";

export default async function Home({
	searchParams,
}: {
	searchParams: Promise<Record<string, string>>;
}) {
	const params = await searchParams;
	const search: SearchProductsRequest = {
		name: params['name']!,
		sku: params['sku']!,
	};
	
	return (
		<>
			<h2 className="text-xl font-semibold mb-6">Inventory</h2>
			
			<Suspense fallback={
				<div className="w-full flex items-center justify-center py-6">
					<Spinner className="size-8" />
				</div>
			}>
				<div className="bg-card p-4 rounded-md shadow-md mb-6">
					<h3 className="text-md mb-3">
						Search inventory
					</h3>
					
					<ProductSearch search={search} />
				</div>
				
				<Suspense fallback={
					<div className="w-full flex items-center justify-center py-6">
						<Spinner className="size-8" />
					</div>
				}>
					<ProductList search={search} />
				</Suspense>
			</Suspense>
		</>
	);
}
