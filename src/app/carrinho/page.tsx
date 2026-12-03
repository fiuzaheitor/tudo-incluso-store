import type { Metadata } from "next";
import { CartPage } from "@/components/cart/CartPage/CartPage";

export const metadata: Metadata = { title: "Carrinho" };

export default function Cart() {
  return <CartPage />;
}
