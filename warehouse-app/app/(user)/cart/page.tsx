"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import useCart, { CartItem } from "@/lib/stores/cart";
import CheckoutDialog from "./checkoutDialog";
import UpdateQuantityDialog from "./updateQuantityDialog";

export default function CartPage() {
	const cart = useCart();
	
	const [updatingItem, setUpdatingItem] = useState<CartItem | null>(null);
	const [checkoutOpen, setCheckoutOpen] = useState(false);
	
	function onRemoveItem(stockId: number) {
		cart.removeItem(stockId);
	}
	
	function onUpdateQuantity(index: number) {
		const item = cart.items[index];
		if (!item) return;

		setUpdatingItem(item);
	}

	function onConfirmQuantityUpdate(stockId: number, quantity: number) {
		cart.setItemQuantity(stockId, quantity);
	}
	
	function onProceedToCheckout() {
		setCheckoutOpen(true);
	}
	
	function onClearCart() {
		cart.clearCart();
	}
	
	function onCheckoutSuccess() {
		cart.clearCart();
	}
	
	return (
		<>
			<h2 className="text-xl font-semibold mb-6">My cart</h2>
			
			{cart.items.length === 0
				? (
					<p>Your cart is empty.</p>
				) : (
					<div className="mb-4">
						<ul className="flex flex-col gap-4 mb-6">
							{cart.items.map((item, index) => (
								<li key={index} className="border rounded-md p-4 shadow-sm flex gap-2">
									<div className="flex-1">
										<div className="flex items-center gap-3">
											<h3 className="text-2xl font-bold">
												{item.name}
											</h3>
											
											<Badge className="bg-blue-50 text-blue-700">
												{item.sku}
											</Badge>
										</div>
										
										<div className="flex flex-col gap-1">
											<p>Price: ${item.pricePerUnit.toFixed(2)}</p>
											<p>Quantity: {item.quantity}</p>
										</div>
									</div>
									
									<div className="flex flex-col justify-around gap-2">
										<Button
											variant="default"
											onClick={() => onRemoveItem(item.stockId)}
										>
											Remove item
										</Button>
										
										<Button
											variant="outline" className="bg-white"
											onClick={() => onUpdateQuantity(index)}
										>
											Update quantity
										</Button>
									</div>
								</li>
							))}
						</ul>
						
						<p className="text-lg font-semibold">
							Total: ${cart.getSubTotal().toFixed(2)}
						</p>
					</div>
				)
			}
			
			{cart.items.length > 0 && (
				<div className="flex gap-3">
					<Button variant="default" onClick={onProceedToCheckout}>
						Proceed to checkout
					</Button>
					
					<Button variant="outline" className="bg-white" onClick={onClearCart}>
						Clear cart
					</Button>
				</div>
			)}

			{updatingItem && (
				<UpdateQuantityDialog
					item={updatingItem}
					open={updatingItem != null}
					onOpenChange={(open) => {
						if (!open) {
							setUpdatingItem(null);
						}
					}}
					onConfirm={onConfirmQuantityUpdate}
				/>
			)}

			{checkoutOpen && (
				<CheckoutDialog
					items={cart.items}
					open={checkoutOpen}
					onOpenChange={setCheckoutOpen}
					onSuccess={onCheckoutSuccess}
				/>
			)}
		</>
	);
}