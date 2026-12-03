"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import type { Order } from "@/types/api";

export function useOrders() {
  const { request } = useAuth();
  const [state, setState] = useState<{ orders?: Order[]; error?: string }>({});

  useEffect(() => {
    let active = true;
    request<Order[]>("/api/orders/me").then(
      (orders) => active && setState({ orders }),
      (error: Error) => active && setState({ error: error.message }),
    );
    return () => {
      active = false;
    };
  }, [request]);

  return state;
}
