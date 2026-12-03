import type { Metadata } from "next";
import { ItemPage } from "@/components/item/ItemPage/ItemPage";
import { getItem } from "@/services/catalog";

export async function generateMetadata({ params }: PageProps<"/item/[slug]">): Promise<Metadata> {
  const item = await getItem((await params).slug).catch(() => null);
  if (!item) return {};
  return {
    title: item.name,
    description: item.shortDescription,
    openGraph: {
      title: item.name,
      description: item.shortDescription,
      images: item.imageUrl.startsWith("https://") ? [item.imageUrl] : undefined,
    },
  };
}

export default function Item({ params }: PageProps<"/item/[slug]">) {
  return <ItemPage params={params} />;
}
