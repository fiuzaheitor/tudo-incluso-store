import { LogoMark } from "@/components/layout/LogoMark/LogoMark";
import styles from "./AuthCard.module.scss";

export function AuthCard({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className={styles.page}>
      <div aria-hidden className={styles.pattern} />
      <div aria-hidden className={styles.glow} />
      <div className={styles.container}>
        <div className={styles.card}>
          <LogoMark size="lg" />
          <h1 className={styles.title}>{title}</h1>
          <p className={styles.text}>{text}</p>
          <div className={styles.content}>{children}</div>
        </div>
      </div>
    </div>
  );
}
