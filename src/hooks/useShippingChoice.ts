"use client";

import type { ShippingMethod } from "@/types/api";
import { parseJson } from "@/utils/json";
import { setLocalStorage, useLocalStorage } from "./useLocalStorage";

const KEY = "ti.shipping";

type Choice = { zipCode: string; method: ShippingMethod };

export function useShippingChoice(fallbackZipCode = "") {
  const saved = parseJson<Partial<Choice>>(useLocalStorage(KEY), {});
  const choice: Choice = { zipCode: saved.zipCode ?? fallbackZipCode, method: saved.method ?? "standard" };
  const save = (patch: Partial<Choice>) => setLocalStorage(KEY, JSON.stringify({ ...choice, ...patch }));
  return {
    ...choice,
    setZipCode: (zipCode: string) => save({ zipCode }),
    setMethod: (method: ShippingMethod) => save({ method }),
  };
}
