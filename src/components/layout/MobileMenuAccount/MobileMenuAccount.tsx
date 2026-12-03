"use client";

import Link from "next/link";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/Button/Button";
import { useAuth } from "@/contexts/AuthContext";
import { ACCOUNT_LINKS } from "@/utils/navigation";
import styles from "./MobileMenuAccount.module.scss";

export function MobileMenuAccount({ onNavigate }: { onNavigate: () => void }) {
  const { user, logout } = useAuth();

  if (!user) {
    return (
      <div className={styles.guest}>
        <Button href="/entrar" onClick={onNavigate}>
          Entrar
        </Button>
        <Button href="/cadastro" onClick={onNavigate} variant="ghost">
          Criar conta
        </Button>
      </div>
    );
  }

  return (
    <>
      <p className={styles.user}>
        <span className={styles.name}>{user.name}</span>
        <span className={styles.email}>{user.email}</span>
      </p>
      <ul className={styles.links}>
        {ACCOUNT_LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href} onClick={onNavigate} className={styles.link}>
              {link.label}
            </Link>
          </li>
        ))}
        <li>
          <button type="button" onClick={logout} className={styles.logout}>
            <LogOut aria-hidden size={16} />
            Sair
          </button>
        </li>
      </ul>
    </>
  );
}
