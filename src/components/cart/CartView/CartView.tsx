"use client";

import { Button } from "@/components/ui/Button/Button";
import { EmptyState } from "@/components/ui/EmptyState/EmptyState";
import { Loading } from "@/components/ui/Loading/Loading";
import { useCart } from "@/contexts/CartContext";
import { CartRow } from "../CartRow/CartRow";
import { CartSummary } from "../CartSummary/CartSummary";
import styles from "./CartView.module.scss";

export function CartView() {
  const { lines, ready, count, subtotal, update, remove } = useCart();

  if (!ready) return <Loading label="Carregando carrinho..." />;

  if (!lines.length) {
    return (
      <div className={styles.empty}>
        <EmptyState title="Seu carrinho está vazio" text="Explore o catálogo e adicione produtos, serviços ou equipamentos para alugar.">
          <Button href="/produtos">Ver produtos</Button>
          <Button href="/servicos" variant="ghost">
            Ver serviços
          </Button>
          <Button href="/locacao" variant="ghost">
            Ver locação
          </Button>
        </EmptyState>
      </div>
    );
  }

  return (
    <div className={styles.layout}>
      <ul className={styles.list}>
        {lines.map((line) => (
          <CartRow key={line.id} line={line} onUpdate={update} onRemove={remove} />
        ))}
      </ul>
      <CartSummary lines={lines} count={count} subtotal={subtotal} />
    </div>
  );
}
