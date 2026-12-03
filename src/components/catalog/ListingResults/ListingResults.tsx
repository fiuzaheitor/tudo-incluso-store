import { Button } from "@/components/ui/Button/Button";
import { EmptyState } from "@/components/ui/EmptyState/EmptyState";
import { Pagination } from "@/components/ui/Pagination/Pagination";
import { Unavailable } from "@/components/ui/Unavailable/Unavailable";
import { tryApi } from "@/services/api";
import type { Category, ItemCard, ItemType, Paged } from "@/types/api";
import { plural } from "@/utils/format";
import { CategoryChips } from "../CategoryChips/CategoryChips";
import { ItemGrid } from "../ItemGrid/ItemGrid";
import { ListingControls } from "../ListingControls/ListingControls";
import styles from "./ListingResults.module.scss";

export type ListingFilters = {
  path: string;
  type?: ItemType;
  offer?: boolean;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

type State = { categoria: string; ordem: string; q: string; pagina: number };

const PAGE_SIZE = 12;
const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value) ?? "";

export async function ListingResults({ path, type, offer, searchParams }: ListingFilters) {
  const params = await searchParams;
  const state: State = {
    categoria: first(params.categoria),
    ordem: first(params.ordem) || "relevance",
    q: first(params.q).trim(),
    pagina: Math.max(1, Math.floor(Number(first(params.pagina))) || 1),
  };

  const query = new URLSearchParams({ page: String(state.pagina), pageSize: String(PAGE_SIZE), sort: state.ordem });
  if (type) query.set("type", type);
  if (offer) query.set("offer", "true");
  if (state.categoria) query.set("category", state.categoria);
  if (state.q) query.set("q", state.q);

  const [categories, result] = await Promise.all([
    tryApi<Category[]>(type ? `/api/categories?type=${type}` : "/api/categories"),
    tryApi<Paged<ItemCard>>(`/api/items?${query}`),
  ]);
  if (!result) {
    return (
      <div className={styles.unavailable}>
        <Unavailable what="os itens" />
      </div>
    );
  }

  const href = (patch: Partial<State>) => {
    const next = { ...state, pagina: 1, ...patch };
    const search = new URLSearchParams();
    if (next.categoria) search.set("categoria", next.categoria);
    if (next.ordem !== "relevance") search.set("ordem", next.ordem);
    if (next.q) search.set("q", next.q);
    if (next.pagina > 1) search.set("pagina", String(next.pagina));
    const qs = search.toString();
    return qs ? `${path}?${qs}` : path;
  };
  const pages = Math.max(1, Math.ceil(result.total / result.pageSize));

  return (
    <>
      <ListingControls key={`${state.q}|${state.ordem}|${state.categoria}`} path={path} q={state.q} ordem={state.ordem} categoria={state.categoria} />
      {categories && categories.length > 0 && (
        <CategoryChips categories={categories} active={state.categoria} href={(categoria) => href({ categoria })} />
      )}
      <p role="status" className={styles.count}>
        {plural(result.total, "resultado", "resultados")}
        {state.q && ` para “${state.q}”`}
      </p>
      {result.items.length ? (
        <ItemGrid items={result.items} eagerCount={4} className={styles.grid} />
      ) : (
        <div className={styles.empty}>
          <EmptyState title="Nenhum item encontrado" text="Tente outro termo de busca, escolha outra categoria ou limpe os filtros.">
            <Button href={path} variant="ghost">
              Limpar filtros
            </Button>
          </EmptyState>
        </div>
      )}
      {pages > 1 && <Pagination page={state.pagina} pages={pages} href={(pagina) => href({ pagina })} />}
    </>
  );
}
