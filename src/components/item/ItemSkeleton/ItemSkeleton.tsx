import { Skeleton } from "@/components/ui/Skeleton/Skeleton";
import styles from "./ItemSkeleton.module.scss";

export function ItemSkeleton() {
  return (
    <div role="status" aria-label="Carregando item">
      <Skeleton className={styles.breadcrumb} />
      <div className={styles.grid}>
        <Skeleton className={styles.image} />
        <div className={styles.info}>
          <Skeleton className={styles.chip} />
          <Skeleton className={styles.title} />
          <Skeleton className={styles.rating} />
          <Skeleton className={styles.text} />
          <Skeleton className={styles.box} />
        </div>
      </div>
    </div>
  );
}
