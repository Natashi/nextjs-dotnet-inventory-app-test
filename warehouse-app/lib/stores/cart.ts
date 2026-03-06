import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "../api/schemas/products";
import { Stock } from "../api/schemas/stocks";

export interface CartItem {
	productId: number;
	stockId: number;
	name: string;
	sku: string;
	pricePerUnit: number;
	quantity: number;
	timestamp: Date;
}

interface AddCartItemInput {
	product: Product;
	stock: Stock;
	amount: number;
}

interface CartState {
	items: CartItem[];
	addItem: (item: AddCartItemInput) => void;
	removeItem: (stockId: number) => void;
	setItemQuantity: (stockId: number, quantity: number) => void;
	clearCart: () => void;
	getItemCount: () => number;
	getSubTotal: () => number;
	isItemInCart: (productId: number, stockId: number) => boolean;
}

const useCart = create<CartState>()(
	persist(
		(set, get) => ({
			items: [],

			addItem: ({ product, stock, amount }) => {
				set((state) => {
					if (!stock.available || stock.amount < amount) {
						return state;
					}
					
					const existingIndex = state.items.findIndex((item) => item.stockId === stock.id);

					if (existingIndex === -1) {
						return {
							items: [
								...state.items,
								{
									productId: product.id,
									stockId: stock.id,
									name: product.name,
									sku: product.sku,
									pricePerUnit: stock.pricePerUnit,
									quantity: amount,
									timestamp: new Date(),
								},
							],
						};
					}
					else {
						// product already in cart, update existing

						const items = state.items.map((item, index) =>
							index === existingIndex ? { ...item, quantity: amount } : item
						);

						return { items };
					}
				});
			},

			removeItem: (stockId: number) => {
				set((state) => ({
					items: state.items.filter((item) => item.stockId !== stockId),
				}));
			},

			setItemQuantity: (stockId: number, quantity: number) => {
				if (quantity <= 0) {
					set((state) => ({
						items: state.items.filter((item) => item.stockId !== stockId),
					}));
				}
				else {
					set((state) => ({
						items: state.items.map((item) =>
							item.stockId === stockId ? { ...item, quantity } : item,
						),
					}));
				}
			},

			clearCart: () => set({ items: [] }),

			getItemCount: () => get().items.reduce((sum, item) => sum + item.quantity, 0),

			getSubTotal: () => get().items.reduce((sum, item) => sum + item.pricePerUnit * item.quantity, 0),
			
			isItemInCart: (productId: number, stockId: number) =>
				get().items.findIndex(
					(item) => item.productId === productId && item.stockId === stockId
				) !== -1,
		}),
		{
			name: "app-cart",
		}
	)
);
export default useCart;