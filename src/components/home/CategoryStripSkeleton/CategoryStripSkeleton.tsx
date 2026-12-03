import { Skeleton } from "@/components/ui/Skeleton/Skeleton";
import styles from "./CategoryStripSkeleton.module.scss";

export function CategoryStripSkeleton() {
  return (
    <div className={styles.strip}>
      {Array.from({ length: 6 }, (_, i) => (
        <Skeleton key={i} className={styles.tile} />
      ))}
    </div>
  );
}
