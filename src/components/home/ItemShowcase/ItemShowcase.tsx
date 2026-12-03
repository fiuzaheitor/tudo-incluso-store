import { ItemGrid } from "@/components/catalog/ItemGrid/ItemGrid";
import { Unavailable } from "@/components/ui/Unavailable/Unavailable";
import { tryApi } from "@/services/api";
import type { ItemCard, Paged } from "@/types/api";
import styles from "./ItemShowcase.module.scss";

export async function ItemShowcase({ query }: { query: string }) {
  const page = await tryApi<Paged<ItemCard>>(`/api/items?${query}`);
  if (!page) return <Unavailable what="os itens" />;
  if (!page.items.length) return <p className={styles.empty}>Nenhum item nesta seção por enquanto.</p>;
  return <ItemGrid items={page.items} />;
}
