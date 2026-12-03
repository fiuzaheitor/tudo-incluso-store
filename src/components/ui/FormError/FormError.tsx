import styles from "./FormError.module.scss";

export function FormError({ children }: { children: React.ReactNode }) {
  return (
    <p role="alert" className={styles.error}>
      {children}
    </p>
  );
}
