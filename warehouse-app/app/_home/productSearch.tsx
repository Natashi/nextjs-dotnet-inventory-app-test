"use client";

import { Button } from "@/components/ui/button";
import { FieldGroup, Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { SearchProductsRequest, searchProductsRequestSchema } from "@/lib/api/schemas/products";
import { zodResolver } from "@hookform/resolvers/zod";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";

export default function ProductSearch({
	search,
}: Readonly<{
	search: SearchProductsRequest,
}>) {
	const path = usePathname();
	const router = useRouter();
	
	const {
		register,
		handleSubmit,
	} = useForm<SearchProductsRequest>({
		resolver: zodResolver(searchProductsRequestSchema),
		defaultValues: search,
	});
	
	async function onSubmit(data: SearchProductsRequest) {
		const query = new URLSearchParams(data as Record<string, string>).toString();
		
		router.push(path + "?" + query);
	}
	
	return (
		<form onSubmit={handleSubmit(onSubmit)}>
			<FieldGroup className="flex flex-col md:flex-row gap-4 mb-4">
				<Field>
					<FieldLabel htmlFor="search-product-name">Name</FieldLabel>
					<Input
						{...register("name")}
						id="search-product-name"
						type="text"
						placeholder="Name"
					/>
				</Field>
				<Field>
					<FieldLabel htmlFor="search-product-sku">SKU</FieldLabel>
					<Input
						{...register("sku")}
						id="search-product-sku"
						type="text"
						placeholder="SKU"
					/>
				</Field>
			</FieldGroup>
			
			<Button className="w-full md:w-auto" type="submit">
				Search
			</Button>
		</form>
	);
}