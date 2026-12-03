import Link from "next/link";
import type { ItemDetail } from "@/types/api";
import { LINES } from "@/utils/format";
import styles from "./ItemBreadcrumb.module.scss";

export function ItemBreadcrumb({ item }: { item: ItemDetail }) {
  const line = LINES[item.type];

  return (
    <nav aria-label="Trilha de navegação" className={styles.breadcrumb}>
      <ol className={styles.list}>
        <li>
          <Link href="/" className={styles.link}>
            Início
          </Link>
        </li>
        <li aria-hidden>/</li>
        <li>
          <Link href={line.href} className={styles.link}>
            {line.plural}
          </Link>
        </li>
        <li aria-hidden>/</li>
        <li>
          <Link href={`${line.href}?categoria=${item.category.slug}`} className={styles.link}>
            {item.category.name}
          </Link>
        </li>
        <li aria-hidden>/</li>
        <li aria-current="page" className={styles.current}>
          {item.name}
        </li>
      </ol>
    </nav>
  );
}
