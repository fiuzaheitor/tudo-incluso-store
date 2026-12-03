export type ItemType = "product" | "service" | "rental";
export type OrderStatus = "received" | "processing" | "shipped" | "completed" | "canceled";
export type PaymentMethod = "pix" | "card" | "boleto";
export type ShippingMethod = "standard" | "express";

export type User = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: "customer" | "admin";
  zipCode: string | null;
  address: string | null;
  city: string | null;
  state: string | null;
  createdAt: string;
};

export type Category = {
  id: number;
  name: string;
  slug: string;
  type: ItemType;
  icon: string;
  itemCount: number;
};

export type ItemCard = {
  id: number;
  type: ItemType;
  name: string;
  slug: string;
  shortDescription: string;
  imageUrl: string;
  price: number;
  oldPrice: number | null;
  rating: number;
  reviewCount: number;
  featured: boolean;
  stock: number;
  category: { id: number; name: string; slug: string };
};

export type Review = { id: number; userName: string; rating: number; comment: string; createdAt: string };

export type ItemDetail = ItemCard & { description: string; specs: string; reviews: Review[] };

export type Banner = {
  id: number;
  title: string;
  subtitle: string;
  imageUrl: string;
  ctaLabel: string;
  ctaHref: string;
  active: boolean;
  sortOrder: number;
};

export type OrderItem = {
  id: number;
  itemId: number | null;
  type: ItemType;
  name: string;
  imageUrl: string;
  unitPrice: number;
  quantity: number;
  rentalDays: number | null;
  total: number;
};

export type Order = {
  id: number;
  code: string;
  status: OrderStatus;
  paymentMethod: string;
  shippingMethod: string | null;
  subtotal: number;
  shipping: number;
  total: number;
  zipCode: string;
  address: string;
  createdAt: string;
  items: OrderItem[];
};

export type Paged<T> = { items: T[]; total: number; page: number; pageSize: number };

export type ShippingOption = { method: ShippingMethod; name: string; price: number; days: number };
export type ShippingQuote = { required: boolean; subtotal: number; options: ShippingOption[] };
