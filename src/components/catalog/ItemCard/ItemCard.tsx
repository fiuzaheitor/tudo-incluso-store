import Link from "next/link";
import { CoverImage } from "@/components/ui/CoverImage/CoverImage";
import { LineChip } from "@/components/ui/LineChip/LineChip";
import { Stars } from "@/components/ui/Stars/Stars";
import type { ItemCard as Item } from "@/types/api";
import { discount } from "@/utils/format";
import { Price } from "../Price/Price";
import styles from "./ItemCard.module.scss";

export function ItemCard({ item, eager = false }: { item: Item; eager?: boolean }) {
  const off = discount(item.price, item.oldPrice);
  const soldOut = item.type === "product" && item.stock === 0;

  return (
    <article data-line={item.type} className={styles.card}>
      <div className={styles.media}>
        <CoverImage
          src={item.imageUrl}
          alt={item.name}
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          loading={eager ? "eager" : "lazy"}
        />
        {(off > 0 || soldOut) && (
          <div className={styles.badges}>
            {off > 0 && <span className={styles.off}>-{off}%</span>}
            {soldOut && <span className={styles.soldOut}>Esgotado</span>}
          </div>
        )}
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>
          <LineChip type={item.type} />
          <span className={styles.category}>{item.category.name}</span>
        </div>
        <h3 className={styles.name}>
          <Link href={`/item/${item.slug}`} className={styles.link}>
            {item.name}
          </Link>
        </h3>
        <p className={styles.description}>{item.shortDescription}</p>
        <Stars rating={item.rating} count={item.reviewCount} />
        <div className={styles.price}>
          <Price item={item} />
        </div>
      </div>
    </article>
  );
}
