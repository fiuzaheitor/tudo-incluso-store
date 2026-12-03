import { Suspense } from "react";
import { ItemDetails } from "../ItemDetails/ItemDetails";
import { ItemSkeleton } from "../ItemSkeleton/ItemSkeleton";
import styles from "./ItemPage.module.scss";

export function ItemPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <div className={styles.page}>
      <Suspense fallback={<ItemSkeleton />}>
        <ItemDetails params={params} />
      </Suspense>
    </div>
  );
}
