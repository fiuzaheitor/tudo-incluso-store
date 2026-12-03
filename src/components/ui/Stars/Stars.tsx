import { Star } from "lucide-react";
import { plural } from "@/utils/format";
import styles from "./Stars.module.scss";

export function Stars({ rating, count, size = "sm" }: { rating: number; count?: number; size?: "sm" | "lg" }) {
  if (count === 0) return <p className={styles.none}>Sem avaliações</p>;
  const note = rating.toLocaleString("pt-BR", { maximumFractionDigits: 1 });

  return (
    <div className={styles.stars}>
      <span role="img" aria-label={`Nota ${note} de 5`} className={styles.icons}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Star key={n} aria-hidden size={size === "lg" ? 20 : 14} className={n <= Math.round(rating) ? styles.filled : styles.empty} />
        ))}
      </span>
      {count !== undefined && (
        <span className={size === "lg" ? styles.countLarge : styles.count}>
          {size === "lg" ? `${note} (${plural(count, "avaliação", "avaliações")})` : `(${count})`}
        </span>
      )}
    </div>
  );
}
