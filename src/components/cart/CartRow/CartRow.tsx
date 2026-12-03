"use client";

import Link from "next/link";
import { Trash2 } from "lucide-react";
import { CoverImage } from "@/components/ui/CoverImage/CoverImage";
import { LineChip } from "@/components/ui/LineChip/LineChip";
import { Stepper } from "@/components/ui/Stepper/Stepper";
import type { CartLine } from "@/types/cart";
import { lineTotal, maxQuantity } from "@/utils/cart";
import { money } from "@/utils/format";
import styles from "./CartRow.module.scss";

type Props = {
  line: CartLine;
  onUpdate: (id: number, patch: Partial<Pick<CartLine, "quantity" | "rentalDays">>) => void;
  onRemove: (id: number) => void;
};

export function CartRow({ line, onUpdate, onRemove }: Props) {
  return (
    <li className={styles.row}>
      <Link href={`/item/${line.slug}`} tabIndex={-1} aria-hidden className={styles.thumb}>
        <CoverImage src={line.imageUrl} alt="" sizes="96px" />
      </Link>
      <div className={styles.body}>
        <div className={styles.info}>
          <LineChip type={line.type} />
          <Link href={`/item/${line.slug}`} className={styles.name}>
            {line.name}
          </Link>
          <p className={styles.unit}>
            {money(line.price)}
            {line.type === "rental" && " / dia"}
          </p>
        </div>
        <div className={styles.steppers}>
          <Stepper
            label="Quantidade"
            context={line.name}
            value={line.quantity}
            min={1}
            max={maxQuantity(line)}
            onChange={(quantity) => onUpdate(line.id, { quantity })}
          />
          {line.type === "rental" && (
            <Stepper
              label="Dias"
              context={line.name}
              value={line.rentalDays ?? 1}
              min={1}
              max={90}
              onChange={(rentalDays) => onUpdate(line.id, { rentalDays })}
            />
          )}
        </div>
        <div className={styles.end}>
          <p className={styles.total}>{money(lineTotal(line))}</p>
          <button type="button" onClick={() => onRemove(line.id)} className={styles.remove}>
            <Trash2 aria-hidden size={16} />
            Remover<span className="srOnly"> {line.name}</span>
          </button>
        </div>
      </div>
    </li>
  );
}
