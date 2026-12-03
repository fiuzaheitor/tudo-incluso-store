import { Button } from "@/components/ui/Button/Button";
import styles from "./HeroFallback.module.scss";

export function HeroFallback() {
  return (
    <div className={styles.hero}>
      <h2 className={styles.title}>Toda a TI que você precisa, em um só lugar.</h2>
      <p className={styles.text}>Compre hardware e software, contrate assistência técnica e alugue equipamentos por diária. Tudo incluso.</p>
      <div className={styles.actions}>
        <Button href="/produtos">Ver produtos</Button>
        <Button href="/servicos" variant="ghost">
          Conhecer os serviços
        </Button>
      </div>
    </div>
  );
}
