"use client";

import Link from "next/link";
import { Suspense, useRef } from "react";
import { Menu, Truck } from "lucide-react";
import { AccountMenu } from "../AccountMenu/AccountMenu";
import { ActiveNavLinks } from "../ActiveNavLinks/ActiveNavLinks";
import { CartLink } from "../CartLink/CartLink";
import { Logo } from "../Logo/Logo";
import { MobileMenu } from "../MobileMenu/MobileMenu";
import { NavLinks } from "../NavLinks/NavLinks";
import { SearchForm } from "../SearchForm/SearchForm";
import styles from "./Header.module.scss";

export function Header() {
  const drawer = useRef<HTMLDialogElement>(null);

  return (
    <header className={styles.header}>
      <div className={styles.bar}>
        <button type="button" onClick={() => drawer.current?.showModal()} aria-label="Abrir menu" className={styles.menuButton}>
          <Menu aria-hidden size={20} />
        </button>
        <Link href="/" aria-label="Tudo Incluso Store, página inicial" className={styles.home}>
          <Logo compact />
        </Link>
        <SearchForm className={styles.search} />
        <div className={styles.actions}>
          <AccountMenu />
          <CartLink />
        </div>
      </div>
      <div className={styles.mobileSearch}>
        <SearchForm />
      </div>
      <nav aria-label="Principal" className={styles.nav}>
        <div className={styles.navInner}>
          <Suspense fallback={<NavLinks />}>
            <ActiveNavLinks />
          </Suspense>
          <p className={styles.shipping}>
            <Truck aria-hidden size={16} className={styles.truck} />
            Frete grátis acima de R$ 499 no envio econômico
          </p>
        </div>
      </nav>
      <MobileMenu dialogRef={drawer} />
    </header>
  );
}
