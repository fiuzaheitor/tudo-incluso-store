import type { Metadata } from "next";
import { Listing } from "@/components/catalog/Listing/Listing";

export const metadata: Metadata = { title: "Produtos" };

export default function ProductsPage({ searchParams }: PageProps<"/produtos">) {
  return (
    <Listing
      title="Produtos"
      description="Notebooks, computadores, componentes, periféricos, redes e softwares, com nota fiscal e garantia."
      path="/produtos"
      type="product"
      searchParams={searchParams}
    />
  );
}
