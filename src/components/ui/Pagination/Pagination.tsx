import Link from "next/link";
import styles from "./Pagination.module.scss";

export function Pagination({ page, pages, href }: { page: number; pages: number; href: (page: number) => string }) {
  const start = Math.max(1, Math.min(page - 2, pages - 4));
  const numbers = Array.from({ length: Math.min(5, pages) }, (_, i) => start + i);

  return (
    <nav aria-label="Paginação" className={styles.pagination}>
      {page > 1 && (
        <Link href={href(page - 1)} className={styles.link}>
          Anterior
        </Link>
      )}
      {numbers.map((n) => (
        <Link key={n} href={href(n)} aria-label={`Página ${n}`} aria-current={n === page ? "page" : undefined} className={styles.number}>
          {n}
        </Link>
      ))}
      {page < pages && (
        <Link href={href(page + 1)} className={styles.link}>
          Próxima
        </Link>
      )}
    </nav>
  );
}
