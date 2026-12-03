"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, LogOut, UserRound } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { cx } from "@/utils/cx";
import { ACCOUNT_LINKS } from "@/utils/navigation";
import styles from "./AccountMenu.module.scss";

export function AccountMenu() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!wrapper.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (user === undefined) return <span aria-hidden className={styles.placeholder} />;

  if (!user) {
    return (
      <Link href="/entrar" className={styles.trigger}>
        <UserRound aria-hidden size={20} />
        <span className={styles.label}>Entrar</span>
      </Link>
    );
  }

  return (
    <div ref={wrapper} className={styles.wrapper}>
      <button ref={button} type="button" aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(!open)} className={styles.trigger}>
        <UserRound aria-hidden size={20} />
        <span className="srOnly">Minha conta, </span>
        <span className={styles.label}>{user.name.split(" ")[0]}</span>
        <ChevronDown aria-hidden size={16} className={cx(styles.chevron, open && styles.open)} />
      </button>
      {open && (
        <div id={menuId} className={styles.menu}>
          <p className={styles.user}>
            <span className={styles.name}>{user.name}</span>
            <span className={styles.email}>{user.email}</span>
          </p>
          <ul className={styles.links}>
            {ACCOUNT_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setOpen(false)} className={styles.link}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.footer}>
            <button type="button" onClick={logout} className={styles.logout}>
              <LogOut aria-hidden size={16} />
              Sair
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
