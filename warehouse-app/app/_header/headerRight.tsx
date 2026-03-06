"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useIsMounted } from "@/lib/hooks/mount";
import useCart from "@/lib/stores/cart";
import { LogsIcon, ShoppingCartIcon } from "lucide-react";
import Link from "next/link";

export default function HeaderRight() {
	const isMounted = useIsMounted();
	
	const cart = useCart();
	const cartItems = cart.getItemCount();
	
	return (
		<div className="flex items-center gap-3">
			{isMounted && cartItems > 0 && (
				<div className="relative w-fit mr-1 cursor-pointer">
					<Button variant="ghost" size="sm" asChild>
						<Link href="/cart">
							<ShoppingCartIcon className="size-4" />
						</Link>
					</Button>
					
					<Badge className="absolute -top-1 -right-1 h-4 min-w-4 px-1 tabular-nums">
						{cartItems}
					</Badge>
				</div>
			)}
			
			<Button variant="ghost" size="sm" asChild>
				<Link href="/orders">
					<LogsIcon className="size-4" />
				</Link>
			</Button>
		</div>
	);
}
