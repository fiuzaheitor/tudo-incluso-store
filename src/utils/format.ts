import type { ItemType, OrderStatus } from "@/types/api";

const brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
const day = new Intl.DateTimeFormat("pt-BR", { dateStyle: "medium", timeZone: "America/Sao_Paulo" });

export const money = (value: number) => brl.format(value);
export const formatDate = (value: string | number) => day.format(new Date(value));
export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
export const onlyDigits = (value: string) => value.replace(/\D/g, "");
export const maskCep = (value: string) => onlyDigits(value).slice(0, 8).replace(/^(\d{5})(\d)/, "$1-$2");
export const discount = (price: number, oldPrice: number | null) =>
  oldPrice && oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0;

export const LINES: Record<ItemType, { label: string; plural: string; href: string }> = {
  product: { label: "Produto", plural: "Produtos", href: "/produtos" },
  service: { label: "Serviço", plural: "Serviços", href: "/servicos" },
  rental: { label: "Locação", plural: "Locação", href: "/locacao" },
};

export const STATUS: Record<OrderStatus, string> = {
  received: "Recebido",
  processing: "Em andamento",
  shipped: "Enviado",
  completed: "Concluído",
  canceled: "Cancelado",
};

export const PAYMENT: Record<string, string> = { pix: "Pix", card: "Cartão de crédito", boleto: "Boleto" };
export const SHIPPING: Record<string, string> = { standard: "Econômico", express: "Expresso" };

export const UFS = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
  "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
];
