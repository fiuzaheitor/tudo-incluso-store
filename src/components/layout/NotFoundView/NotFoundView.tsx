import { Button } from "@/components/ui/Button/Button";
import styles from "./NotFoundView.module.scss";

export function NotFoundView() {
  return (
    <div className={styles.page}>
      <div aria-hidden className={styles.pattern} />
      <div className={styles.content}>
        <p aria-hidden className={styles.code}>
          404
        </p>
        <h1 className={styles.title}>Página não encontrada</h1>
        <p className={styles.text}>O endereço pode ter mudado ou o item saiu do catálogo. Busque pelo nome ou volte para a página inicial.</p>
        <div className={styles.actions}>
          <Button href="/">Ir para a página inicial</Button>
          <Button href="/busca" variant="ghost">
            Buscar no catálogo
          </Button>
        </div>
      </div>
    </div>
  );
}
