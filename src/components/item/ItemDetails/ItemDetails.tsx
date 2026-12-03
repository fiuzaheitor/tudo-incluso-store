import { notFound } from "next/navigation";
import { Price } from "@/components/catalog/Price/Price";
import { CoverImage } from "@/components/ui/CoverImage/CoverImage";
import { LineChip } from "@/components/ui/LineChip/LineChip";
import { Stars } from "@/components/ui/Stars/Stars";
import { Unavailable } from "@/components/ui/Unavailable/Unavailable";
import { ApiError } from "@/services/api";
import { getItem } from "@/services/catalog";
import type { ItemDetail } from "@/types/api";
import { plural } from "@/utils/format";
import { ItemBreadcrumb } from "../ItemBreadcrumb/ItemBreadcrumb";
import { PurchaseBox } from "../PurchaseBox/PurchaseBox";
import { ReviewForm } from "../ReviewForm/ReviewForm";
import { ReviewList } from "../ReviewList/ReviewList";
import { SpecList } from "../SpecList/SpecList";
import styles from "./ItemDetails.module.scss";

export async function ItemDetails({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let item: ItemDetail;
  try {
    item = await getItem(slug);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound();
    return <Unavailable what="este item" />;
  }

  const rating = item.rating.toLocaleString("pt-BR", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

  return (
    <div data-line={item.type}>
      <ItemBreadcrumb item={item} />

      <div className={styles.top}>
        <div className={styles.media}>
          <CoverImage src={item.imageUrl} alt={item.name} sizes="(min-width: 1024px) 50vw, 100vw" loading="eager" fetchPriority="high" />
        </div>

        <div>
          <div className={styles.meta}>
            <LineChip type={item.type} />
            <span className={styles.category}>{item.category.name}</span>
          </div>
          <h1 className={styles.name}>{item.name}</h1>
          <div className={styles.rating}>
            <Stars rating={item.rating} count={item.reviewCount} size="lg" />
          </div>
          <p className={styles.summary}>{item.shortDescription}</p>

          <div className={styles.buy}>
            <Price item={item} size="lg" />
            <PurchaseBox
              item={{
                id: item.id,
                slug: item.slug,
                name: item.name,
                imageUrl: item.imageUrl,
                type: item.type,
                price: item.price,
                stock: item.stock,
              }}
            />
          </div>
        </div>
      </div>

      <div className={styles.details}>
        <section>
          <h2 className={styles.heading}>Descrição</h2>
          <p className={styles.description}>{item.description}</p>
        </section>
        <SpecList specs={item.specs ?? ""} />
      </div>

      <section className={styles.reviews}>
        <div className={styles.reviewsHeader}>
          <h2 className={styles.heading}>Avaliações</h2>
          {item.reviewCount > 0 && (
            <div className={styles.score}>
              <span className={styles.average}>{rating}</span>
              <Stars rating={item.rating} />
              {plural(item.reviewCount, "avaliação", "avaliações")}
            </div>
          )}
        </div>
        <div className={styles.reviewsGrid}>
          <ReviewList reviews={item.reviews} />
          <ReviewForm itemId={item.id} slug={item.slug} />
        </div>
      </section>
    </div>
  );
}
