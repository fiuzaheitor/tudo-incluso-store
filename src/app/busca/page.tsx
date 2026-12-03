import type { Metadata } from "next";
import { Listing } from "@/components/catalog/Listing/Listing";

export const metadata: Metadata = { title: "Busca" };

export default function SearchPage({ searchParams }: PageProps<"/busca">) {
  return (
    <Listing
      title="Busca"
      description="Procure em todo o catálogo: produtos, serviços e locação."
      path="/busca"
      searchParams={searchParams}
    />
  );
}
