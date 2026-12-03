"use client";

import { Minus, Plus } from "lucide-react";
import { useId } from "react";
import styles from "./Stepper.module.scss";

type Props = { label: string; context?: string; value: number; min: number; max: number; onChange: (value: number) => void };

export function Stepper({ label, context, value, min, max, onChange }: Props) {
  const id = useId();
  const of = context ? ` de ${context}` : "";
  const clamp = (n: number) => (Number.isNaN(n) ? value : Math.min(max, Math.max(min, Math.round(n))));

  return (
    <div>
      <label htmlFor={id} className={styles.label}>
        {label}
        {of && <span className="srOnly">{of}</span>}
      </label>
      <div className={styles.group}>
        <button type="button" className={styles.button} disabled={value <= min} onClick={() => onChange(value - 1)} aria-label={`Diminuir ${label.toLowerCase()}${of}`}>
          <Minus aria-hidden size={16} />
        </button>
        <input
          key={value}
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          defaultValue={value}
          onBlur={(e) => {
            const next = clamp(e.target.valueAsNumber);
            e.target.value = String(next);
            if (next !== value) onChange(next);
          }}
          onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
          className={styles.input}
        />
        <button type="button" className={styles.button} disabled={value >= max} onClick={() => onChange(value + 1)} aria-label={`Aumentar ${label.toLowerCase()}${of}`}>
          <Plus aria-hidden size={16} />
        </button>
      </div>
    </div>
  );
}
