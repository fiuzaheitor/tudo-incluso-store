import { Stars } from "@/components/ui/Stars/Stars";
import type { Review } from "@/types/api";
import { formatDate } from "@/utils/format";
import styles from "./ReviewList.module.scss";

export function ReviewList({ reviews }: { reviews: Review[] }) {
  if (!reviews.length) {
    return <p className={styles.empty}>Este item ainda não tem avaliações. Depois de usar, conte para os próximos clientes o que achou.</p>;
  }

  return (
    <ul className={styles.list}>
      {reviews.map((review) => (
        <li key={review.id} className={styles.review}>
          <div className={styles.top}>
            <Stars rating={review.rating} />
            <time dateTime={review.createdAt} className={styles.date}>
              {formatDate(review.createdAt)}
            </time>
          </div>
          <p className={styles.comment}>{review.comment}</p>
          <p className={styles.author}>{review.userName}</p>
        </li>
      ))}
    </ul>
  );
}
