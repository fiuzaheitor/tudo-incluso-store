"use client";

import { Button } from "@/components/ui/Button/Button";
import { EmptyState } from "@/components/ui/EmptyState/EmptyState";
import { LineChip } from "@/components/ui/LineChip/LineChip";
import { Loading } from "@/components/ui/Loading/Loading";
import { useOrders } from "@/hooks/useOrders";
import { formatDate, money, plural } from "@/utils/format";
import { StatusBadge } from "../StatusBadge/StatusBadge";
import styles from "./ServiceList.module.scss";

const DAY = 24 * 60 * 60 * 1000;

export function ServiceList() {
  const { orders, error } = useOrders();
  const rows = orders?.flatMap((order) => order.items.filter((item) => item.type !== "product").map((item) => ({ order, item }))) ?? [];

  return (
    <section>
      <h2 className={styles.title}>Meus serviços</h2>
      <p className={styles.intro}>Serviços contratados e equipamentos alugados nos seus pedidos.</p>
      <div className={styles.content}>
        {error ? (
          <p role="alert" className={styles.error}>
            {error}
          </p>
        ) : !orders ? (
          <Loading label="Carregando serviços..." />
        ) : !rows.length ? (
          <EmptyState title="Nenhum serviço ou locação por aqui" text="Contrate um serviço ou alugue um equipamento e acompanhe tudo nesta página.">
            <Button href="/servicos">Ver serviços</Button>
            <Button href="/locacao" variant="ghost">
              Ver locação
            </Button>
          </EmptyState>
        ) : (
          <ul className={styles.list}>
            {rows.map(({ order, item }) => {
              const days = item.rentalDays ?? 0;
              const details = [
                ["Pedido", <span key="code" className={styles.mono}>{order.code}</span>],
                [item.type === "rental" ? "Pedido em" : "Contratado em", formatDate(order.createdAt)],
                ...(item.type === "rental"
                  ? [
                      ["Diárias", plural(days, "dia", "dias")],
                      ["Devolução prevista", formatDate(new Date(order.createdAt).getTime() + days * DAY)],
                    ]
                  : []),
                ["Quantidade", String(item.quantity)],
                ["Valor", <span key="total" className={styles.mono}>{money(item.total)}</span>],
              ];
              return (
                <li key={item.id} className={styles.card}>
                  <div className={styles.top}>
                    <LineChip type={item.type} />
                    <StatusBadge status={order.status} />
                  </div>
                  <p className={styles.name}>{item.name}</p>
                  <dl className={styles.details}>
                    {details.map(([label, value]) => (
                      <div key={String(label)}>
                        <dt className={styles.label}>{label}</dt>
                        <dd className={styles.value}>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}
