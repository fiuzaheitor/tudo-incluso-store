"use client";

import { X } from "lucide-react";
import type { RefObject } from "react";
import { Logo } from "../Logo/Logo";
import { MobileMenuAccount } from "../MobileMenuAccount/MobileMenuAccount";
import { NavLinks } from "../NavLinks/NavLinks";
import styles from "./MobileMenu.module.scss";

export function MobileMenu({ dialogRef }: { dialogRef: RefObject<HTMLDialogElement | null> }) {
  const close = () => dialogRef.current?.close();

  return (
    <dialog ref={dialogRef} aria-label="Menu" onClick={(e) => e.target === e.currentTarget && close()} className={styles.drawer}>
      <div className={styles.panel}>
        <div className={styles.top}>
          <Logo />
          <button type="button" onClick={close} aria-label="Fechar menu" className={styles.close}>
            <X aria-hidden size={20} />
          </button>
        </div>
        <nav aria-label="Menu principal" className={styles.nav}>
          <NavLinks vertical onNavigate={close} />
        </nav>
        <div className={styles.account}>
          <MobileMenuAccount onNavigate={close} />
        </div>
      </div>
    </dialog>
  );
}
