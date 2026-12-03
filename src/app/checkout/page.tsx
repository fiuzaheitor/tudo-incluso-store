import type { Metadata } from "next";
import { CheckoutPage } from "@/components/checkout/CheckoutPage/CheckoutPage";

export const metadata: Metadata = { title: "Finalizar compra" };

export default function Checkout() {
  return <CheckoutPage />;
}
