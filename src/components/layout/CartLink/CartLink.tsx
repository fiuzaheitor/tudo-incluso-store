"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/contexts/CartContext";
import { plural } from "@/utils/format";
import styles from "./CartLink.module.scss";

export function CartLink() {
  const { count } = useCart();
  return (
    <Link href="/carrinho" aria-label={`Carrinho, ${plural(count, "item", "itens")}`} className={styles.cart}>
      <ShoppingCart aria-hidden size={20} />
      {count > 0 && (
        <span aria-hidden className={styles.badge}>
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
