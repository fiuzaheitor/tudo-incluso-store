import { Suspense } from "react";
import { Skeleton } from "@/components/ui/Skeleton/Skeleton";
import { HeroBanners } from "../HeroBanners/HeroBanners";
import styles from "./HeroSection.module.scss";

export function HeroSection() {
  return (
    <div className={styles.section}>
      <div aria-hidden className={styles.pattern} />
      <div aria-hidden className={styles.glow} />
      <div className={styles.inner}>
        <Suspense fallback={<Skeleton className={styles.skeleton} />}>
          <HeroBanners />
        </Suspense>
      </div>
    </div>
  );
}
