"use client";

import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function useLocalStorage(key: string) {
  return useSyncExternalStore<string | null | undefined>(
    subscribe,
    () => localStorage.getItem(key),
    () => undefined,
  );
}

export function setLocalStorage(key: string, value: string | null) {
  if (value === null) localStorage.removeItem(key);
  else localStorage.setItem(key, value);
  listeners.forEach((listener) => listener());
}
