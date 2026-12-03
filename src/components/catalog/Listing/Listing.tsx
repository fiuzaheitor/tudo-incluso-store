import { Suspense } from "react";
import { ListingResults, type ListingFilters } from "../ListingResults/ListingResults";
import { ListingSkeleton } from "../ListingSkeleton/ListingSkeleton";
import styles from "./Listing.module.scss";

export function Listing({ title, description, ...filters }: ListingFilters & { title: string; description: string }) {
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.description}>{description}</p>
      <Suspense fallback={<ListingSkeleton />}>
        <ListingResults {...filters} />
      </Suspense>
    </div>
  );
}
