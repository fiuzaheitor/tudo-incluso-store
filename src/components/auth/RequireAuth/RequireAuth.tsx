"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";
import { Loading } from "@/components/ui/Loading/Loading";
import { useAuth } from "@/contexts/AuthContext";

export function RequireAuth({ next, children }: { next?: string; children: React.ReactNode }) {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const target = next ?? pathname;

  useEffect(() => {
    if (user === null) router.replace(`/entrar?next=${target}`);
  }, [user, router, target]);

  return user ? children : <Loading />;
}
