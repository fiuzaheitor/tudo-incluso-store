"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, Package, UserRound, Wrench } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { cx } from "@/utils/cx";
import styles from "./AccountShell.module.scss";

const LINKS = [
  { href: "/conta/pedidos", label: "Meus pedidos", icon: Package },
  { href: "/conta/servicos", label: "Meus serviços", icon: Wrench },
  { href: "/conta/dados", label: "Dados cadastrais", icon: UserRound },
];

export function AccountShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Minha conta</h1>
      <p className={styles.greeting}>
        {user && `Olá, ${user.name.split(" ")[0]}. Acompanhe pedidos, serviços e locações e mantenha seus dados em dia.`}
      </p>
      <div className={styles.layout}>
        <nav aria-label="Minha conta" className={styles.nav}>
          <ul className={styles.links}>
            {LINKS.map(({ href, label, icon: Icon }) => (
              <li key={href} className={styles.item}>
                <Link href={href} aria-current={pathname === href ? "page" : undefined} className={styles.link}>
                  <Icon aria-hidden size={16} />
                  {label}
                </Link>
              </li>
            ))}
            <li className={cx(styles.item, styles.logoutItem)}>
              <button type="button" onClick={logout} className={cx(styles.link, styles.logout)}>
                <LogOut aria-hidden size={16} />
                Sair
              </button>
            </li>
          </ul>
        </nav>
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
