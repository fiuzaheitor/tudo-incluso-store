import { Skeleton } from "@/components/ui/Skeleton/Skeleton";
import { ItemGridSkeleton } from "../ItemGridSkeleton/ItemGridSkeleton";
import styles from "./ListingSkeleton.module.scss";

export function ListingSkeleton() {
  return (
    <div className={styles.skeleton}>
      <Skeleton className={styles.controls} />
      <div className={styles.chips}>
        {Array.from({ length: 5 }, (_, i) => (
          <Skeleton key={i} className={styles.chip} />
        ))}
      </div>
      <ItemGridSkeleton count={8} />
    </div>
  );
}
