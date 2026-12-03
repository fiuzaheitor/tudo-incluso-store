import Image from "next/image";
import { cx } from "@/utils/cx";
import { LogoMark } from "../LogoMark/LogoMark";
import styles from "./Logo.module.scss";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className={styles.logo}>
      <LogoMark />
      <Image src="/brand/letreiro.png" alt="Tudo Incluso Store" width={753} height={85} className={cx(styles.name, compact && styles.compact)} />
    </span>
  );
}
