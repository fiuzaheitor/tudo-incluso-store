import Link from "next/link";
import { BadgePercent } from "lucide-react";
import { cx } from "@/utils/cx";
import styles from "./NavLinks.module.scss";

const NAV = [
  { href: "/produtos", label: "Produtos", line: "product" },
  { href: "/servicos", label: "Serviços", line: "service" },
  { href: "/locacao", label: "Locação", line: "rental" },
  { href: "/ofertas", label: "Ofertas" },
];

type Props = { pathname?: string; vertical?: boolean; onNavigate?: () => void };

export function NavLinks({ pathname = "", vertical = false, onNavigate }: Props) {
  return (
    <ul className={vertical ? styles.vertical : styles.horizontal}>
      {NAV.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            onClick={onNavigate}
            data-line={link.line}
            aria-current={pathname === link.href ? "page" : undefined}
            className={cx(styles.link, vertical ? styles.drawerLink : styles.barLink)}
          >
            {link.line ? (
              <span aria-hidden className={styles.dotBox}>
                <span className={styles.dot} />
              </span>
            ) : (
              <BadgePercent aria-hidden size={16} className={styles.offers} />
            )}
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
