import styles from "./CheckoutStep.module.scss";

export function CheckoutStep({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section className={styles.step}>
      <h2 className={styles.title}>
        <span aria-hidden className={styles.number}>
          {n}
        </span>
        {title}
      </h2>
      <div className={styles.content}>{children}</div>
    </section>
  );
}
