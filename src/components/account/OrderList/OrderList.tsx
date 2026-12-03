"use client";

import { Button } from "@/components/ui/Button/Button";
import { EmptyState } from "@/components/ui/EmptyState/EmptyState";
import { Loading } from "@/components/ui/Loading/Loading";
import { useOrders } from "@/hooks/useOrders";
import { OrderCard } from "../OrderCard/OrderCard";
import styles from "./OrderList.module.scss";

export function OrderList() {
  const { orders, error } = useOrders();

  return (
    <section>
      <h2 className={styles.title}>Meus pedidos</h2>
      <div className={styles.content}>
        {error ? (
          <p role="alert" className={styles.error}>
            {error}
          </p>
        ) : !orders ? (
          <Loading label="Carregando pedidos..." />
        ) : !orders.length ? (
          <EmptyState title="Você ainda não fez pedidos" text="Quando você comprar, contratar ou alugar algo, o pedido aparece aqui com o status atualizado.">
            <Button href="/produtos">Começar a comprar</Button>
          </EmptyState>
        ) : (
          <ul className={styles.list}>
            {orders.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
