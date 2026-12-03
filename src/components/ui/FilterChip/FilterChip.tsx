import Link from "next/link";
import type { ItemType } from "@/types/api";
import styles from "./FilterChip.module.scss";

type Props = { href: string; active: boolean; line?: ItemType; children: React.ReactNode };

export function FilterChip({ href, active, line, children }: Props) {
  return (
    <Link href={href} scroll={false} data-line={line} aria-current={active ? "true" : undefined} className={styles.chip}>
      {line && <span aria-hidden className={styles.dot} />}
      {children}
    </Link>
  );
}
