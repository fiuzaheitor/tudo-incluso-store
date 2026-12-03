import type { ItemDetail } from "@/types/api";
import { api } from "./api";

export const getItem = (slug: string) => api<ItemDetail>(`/api/items/${encodeURIComponent(slug)}`);
