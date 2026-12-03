import type { Metadata } from "next";
import { Listing } from "@/components/catalog/Listing/Listing";

export const metadata: Metadata = { title: "Ofertas" };

export default function OffersPage({ searchParams }: PageProps<"/ofertas">) {
  return (
    <Listing
      title="Ofertas"
      description="Produtos, serviços e locações com preço reduzido por tempo limitado."
      path="/ofertas"
      offer
      searchParams={searchParams}
    />
  );
}
