import Link from "next/link";
import { Button } from "@/components/ui/Button/Button";
import type { CartLine } from "@/types/cart";
import { lineTotal } from "@/utils/cart";
import { money, plural } from "@/utils/format";
import styles from "./CheckoutSummary.module.scss";

type Props = { lines: CartLine[]; subtotal: number; shippingLabel: string; total: number; pending: boolean; error: string };

export function CheckoutSummary({ lines, subtotal, shippingLabel, total, pending, error }: Props) {
  return (
    <aside className={styles.summary}>
      <h2 className={styles.title}>Resumo</h2>
      <ul className={styles.lines}>
        {lines.map((line) => (
          <li key={line.id} className={styles.line}>
            <span className={styles.lineInfo}>
              <span className={styles.lineName}>{line.name}</span>
              <span className={styles.lineDetails}>
                {plural(line.quantity, "unidade", "unidades")}
                {line.rentalDays && `, ${plural(line.rentalDays, "dia", "dias")}`}
              </span>
            </span>
            <span className={styles.mono}>{money(lineTotal(line))}</span>
          </li>
        ))}
      </ul>
      <dl className={styles.totals}>
        <div className={styles.row}>
          <dt className={styles.label}>Subtotal</dt>
          <dd className={styles.mono}>{money(subtotal)}</dd>
        </div>
        <div className={styles.row}>
          <dt className={styles.label}>Frete</dt>
          <dd className={styles.mono}>{shippingLabel}</dd>
        </div>
        <div className={styles.totalRow}>
          <dt className={styles.totalLabel}>Total</dt>
          <dd className={styles.totalValue}>{money(total)}</dd>
        </div>
      </dl>
      <Button type="submit" disabled={pending} block className={styles.submit}>
        {pending ? "Confirmando..." : "Confirmar pedido"}
      </Button>
      {error && (
        <p role="alert" className={styles.error}>
          {error}
        </p>
      )}
      <Link href="/carrinho" className={styles.back}>
        Voltar ao carrinho
      </Link>
    </aside>
  );
}
