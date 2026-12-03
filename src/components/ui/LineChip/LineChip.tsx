import type { ItemType } from "@/types/api";
import { LINES } from "@/utils/format";
import styles from "./LineChip.module.scss";

export function LineChip({ type }: { type: ItemType }) {
  return (
    <span data-line={type} className={styles.chip}>
      <span aria-hidden className={styles.dot} />
      {LINES[type].label}
    </span>
  );
}
