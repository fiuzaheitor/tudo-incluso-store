"use client";

import Form from "next/form";
import { Search } from "lucide-react";
import { useId } from "react";
import { Button } from "@/components/ui/Button/Button";
import styles from "./ListingControls.module.scss";

const SORTS = [
  ["relevance", "Relevância"],
  ["price_asc", "Menor preço"],
  ["price_desc", "Maior preço"],
  ["rating", "Mais bem avaliados"],
  ["newest", "Mais recentes"],
];

type Props = { path: string; q: string; ordem: string; categoria: string };

export function ListingControls({ path, q, ordem, categoria }: Props) {
  const searchId = useId();
  const sortId = useId();

  return (
    <Form action={path} scroll={false} className={styles.form}>
      {categoria && <input type="hidden" name="categoria" value={categoria} />}
      <div className={styles.searchField}>
        <label htmlFor={searchId} className={styles.label}>
          Buscar
        </label>
        <div className={styles.searchBox}>
          <Search aria-hidden size={16} className={styles.searchIcon} />
          <input id={searchId} name="q" type="search" defaultValue={q} placeholder="Nome ou descrição" className={styles.search} />
        </div>
      </div>
      <div>
        <label htmlFor={sortId} className={styles.label}>
          Ordenar por
        </label>
        <select id={sortId} name="ordem" defaultValue={ordem} onChange={(e) => e.currentTarget.form?.requestSubmit()} className={styles.sort}>
          {SORTS.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <Button type="submit" variant="ghost">
        Aplicar
      </Button>
    </Form>
  );
}
