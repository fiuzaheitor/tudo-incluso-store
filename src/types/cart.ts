import type { ItemCard } from "./api";

export type CartItem = Pick<ItemCard, "id" | "slug" | "name" | "imageUrl" | "type" | "price" | "stock">;
export type CartLine = CartItem & { quantity: number; rentalDays: number | null };
