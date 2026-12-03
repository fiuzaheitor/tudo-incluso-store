"use client";

import { useId } from "react";
import { cx } from "@/utils/cx";
import styles from "./Field.module.scss";

type Props = React.InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
  hint?: string;
  options?: readonly string[];
};

export function Field({ label, error, hint, options, className, ...props }: Props) {
  const id = useId();
  const message = error || hint;
  const control = {
    id,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": message ? `${id}-msg` : undefined,
    className: styles.control,
  };

  return (
    <div className={className}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      {options ? (
        <select {...control} name={props.name} defaultValue={props.defaultValue as string}>
          <option value="">Selecione</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
        </select>
      ) : (
        <input {...control} {...props} />
      )}
      {message && (
        <p id={`${id}-msg`} className={cx(styles.message, error && styles.error)}>
          {message}
        </p>
      )}
    </div>
  );
}
