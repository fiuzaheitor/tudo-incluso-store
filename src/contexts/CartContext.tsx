"use client";

import { createContext, use, useMemo, useState } from "react";
import { setLocalStorage, useLocalStorage } from "@/hooks/useLocalStorage";
import type { CartItem, CartLine } from "@/types/cart";
import { lineTotal, maxQuantity } from "@/utils/cart";
import { money, plural } from "@/utils/format";
import { parseJson } from "@/utils/json";

const KEY = "ti.cart";
const EMPTY: CartLine[] = [];

type CartValue = {
  lines: CartLine[];
  ready: boolean;
  count: number;
  subtotal: number;
  add: (item: CartItem, quantity: number, rentalDays: number | null) => void;
  update: (id: number, patch: Partial<Pick<CartLine, "quantity" | "rentalDays">>) => void;
  remove: (id: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartValue | null>(null);

const totals = (lines: CartLine[]) => ({
  count: lines.reduce((sum, line) => sum + line.quantity, 0),
  subtotal: lines.reduce((sum, line) => sum + lineTotal(line), 0),
});

export function CartProvider({ children }: { children: React.ReactNode }) {
  const raw = useLocalStorage(KEY);
  const lines = useMemo(() => parseJson(raw, EMPTY), [raw]);
  const [message, setMessage] = useState("");

  const value = useMemo<CartValue>(() => {
    const current = () => parseJson(localStorage.getItem(KEY), EMPTY);
    function save(next: CartLine[], text: string) {
      setLocalStorage(KEY, next.length ? JSON.stringify(next) : null);
      const { count, subtotal } = totals(next);
      setMessage(`${text} ${plural(count, "item", "itens")} no carrinho, subtotal de ${money(subtotal)}.`);
    }

    return {
      lines,
      ready: raw !== undefined,
      ...totals(lines),
      add(item, quantity, rentalDays) {
        const all = current();
        const found = all.find((line) => line.id === item.id);
        const next = found
          ? all.map((line) =>
              line.id === item.id
                ? { ...line, ...item, quantity: Math.min(line.quantity + quantity, maxQuantity(item)), rentalDays }
                : line,
            )
          : [...all, { ...item, quantity, rentalDays }];
        save(next, `${item.name} adicionado ao carrinho.`);
      },
      update(id, patch) {
        const next = current().map((line) => (line.id === id ? { ...line, ...patch } : line));
        const line = next.find((l) => l.id === id);
        if (!line) return;
        const days = line.rentalDays ? `, ${plural(line.rentalDays, "dia", "dias")}` : "";
        save(next, `${line.name}: ${plural(line.quantity, "unidade", "unidades")}${days}.`);
      },
      remove(id) {
        const all = current();
        save(
          all.filter((line) => line.id !== id),
          `${all.find((line) => line.id === id)?.name ?? "Item"} removido do carrinho.`,
        );
      },
      clear: () => setLocalStorage(KEY, null),
    };
  }, [lines, raw]);

  return (
    <CartContext value={value}>
      {children}
      <p role="status" className="srOnly">
        {message}
      </p>
    </CartContext>
  );
}

export const useCart = () => use(CartContext)!;
