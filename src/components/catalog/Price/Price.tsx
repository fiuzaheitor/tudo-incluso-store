import type { ItemCard } from "@/types/api";
import { cx } from "@/utils/cx";
import { discount, money } from "@/utils/format";
import styles from "./Price.module.scss";

export function Price({ item, size = "sm" }: { item: Pick<ItemCard, "type" | "price" | "oldPrice">; size?: "sm" | "lg" }) {
  const off = discount(item.price, item.oldPrice);

  return (
    <div className={cx(styles.price, size === "lg" && styles.large)}>
      {off > 0 && (
        <p className={styles.old}>
          <span className="srOnly">Preço anterior: </span>
          <s className={styles.mono}>{money(item.oldPrice!)}</s>
          <span className={styles.off}>-{off}%</span>
        </p>
      )}
      <p className={styles.current}>
        {item.type === "service" && <span className={styles.unit}>a partir de </span>}
        <span className={styles.value}>{money(item.price)}</span>
        {item.type === "rental" && <span className={styles.unit}> / dia</span>}
      </p>
      {item.type === "product" && (
        <p className={styles.installments}>
          ou 10x de <span className={styles.mono}>{money(item.price / 10)}</span> sem juros
        </p>
      )}
    </div>
  );
}
