import Link from "next/link";
import { CategoryIcon } from "@/components/catalog/CategoryIcon/CategoryIcon";
import { Unavailable } from "@/components/ui/Unavailable/Unavailable";
import { tryApi } from "@/services/api";
import type { Category, ItemType } from "@/types/api";
import { LINES, plural } from "@/utils/format";
import styles from "./CategoryStrip.module.scss";

const ORDER: Record<ItemType, number> = { product: 0, service: 1, rental: 2 };

export async function CategoryStrip() {
  const categories = await tryApi<Category[]>("/api/categories");
  if (!categories) return <Unavailable what="as categorias" />;
  const sorted = [...categories].sort((a, b) => ORDER[a.type] - ORDER[b.type]);

  return (
    <ul className={styles.strip}>
      {sorted.map((category) => (
        <li key={category.id} className={styles.item}>
          <Link href={`${LINES[category.type].href}?categoria=${category.slug}`} data-line={category.type} className={styles.card}>
            <span className={styles.icon}>
              <CategoryIcon name={category.icon} size={20} />
            </span>
            <span>
              <span className={styles.name}>{category.name}</span>
              <span className={styles.count}>
                {LINES[category.type].label}, {plural(category.itemCount, "item", "itens")}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
