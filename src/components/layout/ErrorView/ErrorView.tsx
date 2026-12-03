"use client";

import { Button } from "@/components/ui/Button/Button";
import styles from "./ErrorView.module.scss";

export function ErrorView({ onRetry }: { onRetry: () => void }) {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Algo deu errado</h1>
      <p className={styles.text}>Não foi possível exibir esta página agora. Tente de novo em instantes.</p>
      <Button onClick={onRetry} className={styles.retry}>
        Tentar de novo
      </Button>
    </div>
  );
}
