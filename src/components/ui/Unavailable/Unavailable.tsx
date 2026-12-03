import styles from "./Unavailable.module.scss";

export function Unavailable({ what }: { what: string }) {
  return (
    <div role="status" className={styles.box}>
      <p className={styles.title}>Não foi possível carregar {what} agora.</p>
      <p className={styles.text}>Nossos servidores não responderam. Recarregue a página em instantes.</p>
    </div>
  );
}
