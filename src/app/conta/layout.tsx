import type { Metadata } from "next";
import { AccountShell } from "@/components/account/AccountShell/AccountShell";

export const metadata: Metadata = { title: "Minha conta" };

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return <AccountShell>{children}</AccountShell>;
}
