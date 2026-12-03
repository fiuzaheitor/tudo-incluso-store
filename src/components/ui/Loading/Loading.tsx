import styles from "./Loading.module.scss";

export function Loading({ label = "Carregando..." }: { label?: string }) {
  return (
    <div role="status" className={styles.loading}>
      {label}
    </div>
  );
}
