import type { Metadata } from "next";
import { Listing } from "@/components/catalog/Listing/Listing";

export const metadata: Metadata = { title: "Serviços" };

export default function ServicesPage({ searchParams }: PageProps<"/servicos">) {
  return (
    <Listing
      title="Serviços"
      description="Assistência técnica, redes, segurança, suporte remoto, consultoria em TI e hospedagem de sites."
      path="/servicos"
      type="service"
      searchParams={searchParams}
    />
  );
}
