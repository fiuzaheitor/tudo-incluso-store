import type { Metadata } from "next";
import { Listing } from "@/components/catalog/Listing/Listing";

export const metadata: Metadata = { title: "Locação" };

export default function RentalsPage({ searchParams }: PageProps<"/locacao">) {
  return (
    <Listing
      title="Locação"
      description="Notebooks, projetores, servidores e roteadores por diária, de 1 a 90 dias."
      path="/locacao"
      type="rental"
      searchParams={searchParams}
    />
  );
}
