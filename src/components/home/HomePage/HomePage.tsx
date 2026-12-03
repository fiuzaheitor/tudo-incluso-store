import { Suspense } from "react";
import { ItemGridSkeleton } from "@/components/catalog/ItemGridSkeleton/ItemGridSkeleton";
import { SectionHeader } from "@/components/ui/SectionHeader/SectionHeader";
import { BusinessLines } from "../BusinessLines/BusinessLines";
import { CategoryStrip } from "../CategoryStrip/CategoryStrip";
import { CategoryStripSkeleton } from "../CategoryStripSkeleton/CategoryStripSkeleton";
import { HeroSection } from "../HeroSection/HeroSection";
import { ItemShowcase } from "../ItemShowcase/ItemShowcase";
import { TrustBar } from "../TrustBar/TrustBar";
import styles from "./HomePage.module.scss";

export function HomePage() {
  return (
    <>
      <h1 className="srOnly">Tudo Incluso Store: produtos, serviços e locação de TI</h1>
      <HeroSection />
      <div className={styles.sections}>
        <section>
          <SectionHeader title="Categorias" text="Escolha por onde começar: tem categoria de produto, de serviço e de locação." />
          <Suspense fallback={<CategoryStripSkeleton />}>
            <CategoryStrip />
          </Suspense>
        </section>
        <section>
          <SectionHeader title="Destaques" text="Os itens que mais saem por aqui." href="/busca" link="Ver o catálogo completo" />
          <Suspense fallback={<ItemGridSkeleton count={8} />}>
            <ItemShowcase query="featured=true&pageSize=8" />
          </Suspense>
        </section>
        <BusinessLines />
        <section>
          <SectionHeader title="Em oferta" text="Preços reduzidos por tempo limitado." href="/ofertas" link="Ver todas as ofertas" />
          <Suspense fallback={<ItemGridSkeleton count={8} />}>
            <ItemShowcase query="offer=true&sort=price_asc&pageSize=8" />
          </Suspense>
        </section>
        <TrustBar />
      </div>
    </>
  );
}
