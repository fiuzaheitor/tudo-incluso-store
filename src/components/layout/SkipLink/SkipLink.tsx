import styles from "./SkipLink.module.scss";

export function SkipLink() {
  return (
    <a href="#conteudo" className={styles.skip}>
      Pular para o conteúdo
    </a>
  );
}
