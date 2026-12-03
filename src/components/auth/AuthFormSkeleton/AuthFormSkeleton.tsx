import { Skeleton } from "@/components/ui/Skeleton/Skeleton";
import styles from "./AuthFormSkeleton.module.scss";

export function AuthFormSkeleton({ fields }: { fields: number }) {
  return (
    <div role="status" aria-label="Carregando formulário" className={styles.form}>
      {Array.from({ length: fields }, (_, i) => (
        <div key={i} className={styles.field}>
          <Skeleton className={styles.label} />
          <Skeleton className={styles.control} />
        </div>
      ))}
      <Skeleton className={styles.control} />
    </div>
  );
}
