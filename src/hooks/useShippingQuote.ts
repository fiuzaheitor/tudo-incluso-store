"use client";

import { useEffect, useState } from "react";
import { api } from "@/services/api";
import type { ShippingMethod, ShippingQuote } from "@/types/api";
import type { CartLine } from "@/types/cart";

type Result = { body: string; quote?: ShippingQuote; error?: string };

export function useShippingQuote(zipCode: string, lines: CartLine[], method: ShippingMethod) {
  const body =
    zipCode.length === 8
      ? JSON.stringify({
          zipCode,
          items: lines.map((line) => ({ itemId: line.id, quantity: line.quantity, rentalDays: line.rentalDays })),
        })
      : null;
  const [result, setResult] = useState<Result | null>(null);

  useEffect(() => {
    if (!body) return;
    let active = true;
    api<ShippingQuote>("/api/shipping/quote", { method: "POST", body }).then(
      (quote) => active && setResult({ body, quote }),
      (error: Error) => active && setResult({ body, error: error.message }),
    );
    return () => {
      active = false;
    };
  }, [body]);

  const current = body && result?.body === body ? result : null;
  const quote = current?.quote ?? null;
  return {
    quote,
    error: current?.error ?? "",
    loading: Boolean(body) && !current,
    option: quote?.options.find((option) => option.method === method) ?? quote?.options[0] ?? null,
  };
}
