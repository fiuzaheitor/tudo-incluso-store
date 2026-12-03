"use client";

import Link from "next/link";
import { useState } from "react";
import { CircleCheck, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/Button/Button";
import { Stepper } from "@/components/ui/Stepper/Stepper";
import { useCart } from "@/contexts/CartContext";
import type { CartItem } from "@/types/cart";
import { maxQuantity } from "@/utils/cart";
import { money, plural } from "@/utils/format";
import styles from "./PurchaseBox.module.scss";

export function PurchaseBox({ item }: { item: CartItem }) {
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [days, setDays] = useState(1);
  const [added, setAdded] = useState(false);
  const rental = item.type === "rental";

  if (item.type === "product" && item.stock === 0) {
    return (
      <div className={styles.soldOut}>
        <Button disabled block>
          Produto esgotado
        </Button>
        <p className={styles.soldOutText}>Este produto está sem estoque no momento. Veja opções parecidas na mesma categoria.</p>
      </div>
    );
  }

  const change = (set: (value: number) => void) => (value: number) => {
    set(value);
    setAdded(false);
  };

  return (
    <div className={styles.box}>
      <div className={styles.steppers}>
        <Stepper label="Quantidade" value={quantity} min={1} max={maxQuantity(item)} onChange={change(setQuantity)} />
        {rental && <Stepper label="Dias de locação" value={days} min={1} max={90} onChange={change(setDays)} />}
      </div>

      {(quantity > 1 || rental) && (
        <p className={styles.total}>
          Total para {plural(quantity, "unidade", "unidades")}
          {rental && ` por ${plural(days, "dia", "dias")}`}:{" "}
          <span className={styles.totalValue}>{money(item.price * quantity * (rental ? days : 1))}</span>
        </p>
      )}

      <Button
        block
        onClick={() => {
          add(item, quantity, rental ? days : null);
          setAdded(true);
        }}
      >
        <ShoppingCart aria-hidden size={16} />
        Adicionar ao carrinho
      </Button>

      {added && (
        <p className={styles.added}>
          <CircleCheck aria-hidden size={16} />
          Adicionado ao carrinho.
          <Link href="/carrinho" className={styles.cartLink}>
            Ver carrinho
          </Link>
        </p>
      )}

      {item.type === "product" && (
        <p className={styles.note}>
          {item.stock <= 5 ? `Restam só ${plural(item.stock, "unidade", "unidades")}.` : "Em estoque, pronto para envio."}
        </p>
      )}
      {item.type === "service" && <p className={styles.note}>O valor final é confirmado após o diagnóstico, sem compromisso.</p>}
      {rental && <p className={styles.note}>Locação de 1 a 90 dias, com entrega e retirada no endereço do pedido.</p>}
    </div>
  );
}
