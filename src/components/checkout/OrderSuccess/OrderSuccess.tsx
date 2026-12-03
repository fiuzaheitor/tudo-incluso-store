import { CircleCheck } from "lucide-react";
import { Button } from "@/components/ui/Button/Button";
import type { Order } from "@/types/api";
import { money, PAYMENT } from "@/utils/format";
import styles from "./OrderSuccess.module.scss";

function focusAtTop(heading: HTMLHeadingElement | null) {
  if (!heading) return;
  heading.focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
}

export function OrderSuccess({ order }: { order: Order }) {
  return (
    <div className={styles.success}>
      <CircleCheck aria-hidden size={56} className={styles.icon} />
      <h1 ref={focusAtTop} tabIndex={-1} className={styles.title}>
        Pedido confirmado
      </h1>
      <p className={styles.text}>Recebemos seu pedido. Você acompanha cada etapa em Meus pedidos.</p>
      <div className={styles.box}>
        <p className={styles.codeLabel}>Código do pedido</p>
        <p className={styles.code}>{order.code}</p>
        <dl className={styles.details}>
          <div>
            <dt className={styles.label}>Total</dt>
            <dd className={styles.total}>{money(order.total)}</dd>
          </div>
          <div>
            <dt className={styles.label}>Pagamento</dt>
            <dd className={styles.payment}>{PAYMENT[order.paymentMethod] ?? order.paymentMethod}</dd>
          </div>
        </dl>
      </div>
      <p className={styles.note}>Pagamento simulado: nenhuma cobrança foi feita.</p>
      <div className={styles.actions}>
        <Button href="/conta/pedidos">Ver meus pedidos</Button>
        <Button href="/" variant="ghost">
          Continuar comprando
        </Button>
      </div>
    </div>
  );
}
