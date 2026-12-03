import type { CartItem, CartLine } from "@/types/cart";

export const lineTotal = (line: CartLine) => line.price * line.quantity * (line.rentalDays ?? 1);

export const maxQuantity = (item: Pick<CartItem, "type" | "stock">) => (item.type === "product" ? Math.min(item.stock, 99) : 99);
