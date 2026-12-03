"use client";

import Form from "next/form";
import { Search } from "lucide-react";
import { useId } from "react";
import { cx } from "@/utils/cx";
import styles from "./SearchForm.module.scss";

export function SearchForm({ className }: { className?: string }) {
  const id = useId();
  return (
    <Form action="/busca" role="search" className={cx(styles.form, className)}>
      <label htmlFor={id} className="srOnly">
        Buscar na loja
      </label>
      <input id={id} name="q" type="search" placeholder="Buscar notebooks, assistência, projetores..." className={styles.input} />
      <button type="submit" aria-label="Buscar" className={styles.submit}>
        <Search aria-hidden size={16} />
      </button>
    </Form>
  );
}
