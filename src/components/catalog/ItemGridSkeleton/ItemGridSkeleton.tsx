import { Skeleton } from "@/components/ui/Skeleton/Skeleton";
import styles from "./ItemGridSkeleton.module.scss";

export function ItemGridSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div role="status" aria-label="Carregando itens" className={styles.grid}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className={styles.card}>
          <Skeleton className={styles.image} />
          <Skeleton className={styles.category} />
          <Skeleton className={styles.name} />
          <Skeleton className={styles.price} />
        </div>
      ))}
    </div>
  );
}
