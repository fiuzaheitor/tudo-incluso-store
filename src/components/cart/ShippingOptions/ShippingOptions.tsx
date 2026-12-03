"use client";

import { useId } from "react";
import type { ShippingMethod, ShippingQuote } from "@/types/api";
import { money, plural } from "@/utils/format";
import styles from "./ShippingOptions.module.scss";

type Props = { quote: ShippingQuote; value?: ShippingMethod; onChange: (method: ShippingMethod) => void };

export function ShippingOptions({ quote, value, onChange }: Props) {
  const name = useId();
  if (!quote.required) return <p className={styles.none}>Este pedido não tem frete.</p>;

  return (
    <fieldset className={styles.options}>
      <legend className="srOnly">Opções de frete</legend>
      {quote.options.map((option) => (
        <label key={option.method} className={styles.option}>
          <input
            type="radio"
            name={name}
            value={option.method}
            checked={value === option.method}
            onChange={() => onChange(option.method)}
            className={styles.radio}
          />
          <span className={styles.info}>
            <span className={styles.name}>{option.name}</span>
            <span className={styles.days}>Chega em até {plural(option.days, "dia útil", "dias úteis")}</span>
          </span>
          <span className={styles.price}>{option.price === 0 ? "Grátis" : money(option.price)}</span>
        </label>
      ))}
    </fieldset>
  );
}
