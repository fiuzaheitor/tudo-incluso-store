import { Headset, ShieldCheck, Truck } from "lucide-react";
import styles from "./TrustBar.module.scss";

const TRUST = [
  { icon: Truck, title: "Frete para todo o Brasil", text: "Envio econômico grátis nas compras acima de R$ 499." },
  { icon: ShieldCheck, title: "Garantia de 12 meses", text: "Produtos com nota fiscal e troca sem burocracia." },
  { icon: Headset, title: "Suporte incluso", text: "Ajuda remota para instalar e configurar o que você comprou." },
];

export function TrustBar() {
  return (
    <ul className={styles.bar}>
      {TRUST.map(({ icon: Icon, title, text }) => (
        <li key={title} className={styles.item}>
          <Icon aria-hidden size={24} className={styles.icon} />
          <div>
            <p className={styles.title}>{title}</p>
            <p className={styles.text}>{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
