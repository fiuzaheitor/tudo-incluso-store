import { Barcode, CreditCard, QrCode } from "lucide-react";
import type { PaymentMethod } from "@/types/api";
import { PAYMENT } from "@/utils/format";
import styles from "./PaymentOptions.module.scss";

const PAYMENTS = [
  { value: "pix", icon: QrCode, text: "Pagamento instantâneo, aprovado na hora." },
  { value: "card", icon: CreditCard, text: "Em até 10x sem juros." },
  { value: "boleto", icon: Barcode, text: "Compensação em até 3 dias úteis." },
] as const;

export function PaymentOptions({ value, onChange }: { value: PaymentMethod; onChange: (method: PaymentMethod) => void }) {
  return (
    <>
      <fieldset className={styles.options}>
        <legend className="srOnly">Forma de pagamento</legend>
        {PAYMENTS.map(({ value: method, icon: Icon, text }) => (
          <label key={method} className={styles.option}>
            <span className={styles.top}>
              <Icon aria-hidden size={20} className={styles.icon} />
              <input type="radio" name="payment" value={method} checked={value === method} onChange={() => onChange(method)} className={styles.radio} />
            </span>
            <span className={styles.name}>{PAYMENT[method]}</span>
            <span className={styles.text}>{text}</span>
          </label>
        ))}
      </fieldset>
      <p className={styles.note}>Pagamento simulado para demonstração: nenhuma cobrança é feita.</p>
    </>
  );
}
