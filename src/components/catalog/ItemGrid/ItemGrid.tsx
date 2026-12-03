import type { ItemCard as Item } from "@/types/api";
import { cx } from "@/utils/cx";
import { ItemCard } from "../ItemCard/ItemCard";
import styles from "./ItemGrid.module.scss";

export function ItemGrid({ items, eagerCount = 0, className }: { items: Item[]; eagerCount?: number; className?: string }) {
  return (
    <ul className={cx(styles.grid, className)}>
      {items.map((item, i) => (
        <li key={item.id}>
          <ItemCard item={item} eager={i < eagerCount} />
        </li>
      ))}
    </ul>
  );
}
