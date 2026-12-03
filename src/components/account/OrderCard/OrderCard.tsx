import { CoverImage } from "@/components/ui/CoverImage/CoverImage";
import { LineChip } from "@/components/ui/LineChip/LineChip";
import type { Order } from "@/types/api";
import { formatDate, maskCep, money, PAYMENT, plural, SHIPPING } from "@/utils/format";
import { StatusBadge } from "../StatusBadge/StatusBadge";
import styles from "./OrderCard.module.scss";

export function OrderCard({ order }: { order: Order }) {
  const totals = [
    ["Pagamento", PAYMENT[order.paymentMethod] ?? order.paymentMethod],
    ["Entrega", order.shippingMethod ? (SHIPPING[order.shippingMethod] ?? order.shippingMethod) : "Sem envio"],
    ["Subtotal", money(order.subtotal)],
    ["Frete", order.shipping === 0 ? "Grátis" : money(order.shipping)],
  ];

  return (
    <li className={styles.card}>
      <div className={styles.header}>
        <div>
          <p className={styles.code}>{order.code}</p>
          <p className={styles.date}>
            Pedido feito em <time dateTime={order.createdAt}>{formatDate(order.createdAt)}</time>
          </p>
        </div>
        <StatusBadge status={order.status} />
      </div>

      <ul className={styles.items}>
        {order.items.map((item) => (
          <li key={item.id} className={styles.item}>
            <div className={styles.thumb}>
              <CoverImage src={item.imageUrl} alt="" sizes="56px" />
            </div>
            <div className={styles.info}>
              <p className={styles.name}>{item.name}</p>
              <div className={styles.meta}>
                <LineChip type={item.type} />
                <span>
                  {plural(item.quantity, "unidade", "unidades")}
                  {item.rentalDays && `, ${plural(item.rentalDays, "dia", "dias")}`} de {money(item.unitPrice)}
                </span>
              </div>
            </div>
            <p className={styles.itemTotal}>{money(item.total)}</p>
          </li>
        ))}
      </ul>

      <dl className={styles.totals}>
        {totals.map(([label, value]) => (
          <div key={label}>
            <dt className={styles.label}>{label}</dt>
            <dd className={styles.value}>{value}</dd>
          </div>
        ))}
        <div>
          <dt className={styles.label}>Total</dt>
          <dd className={styles.total}>{money(order.total)}</dd>
        </div>
      </dl>
      <p className={styles.address}>
        Endereço: {order.address}, CEP <span className={styles.mono}>{maskCep(order.zipCode)}</span>
      </p>
    </li>
  );
}
