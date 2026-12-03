import Image from "next/image";
import { cx } from "@/utils/cx";
import styles from "./LogoMark.module.scss";

export function LogoMark({ size = "md" }: { size?: "md" | "lg" }) {
  return <Image src="/brand/marca.png" alt="" width={160} height={160} className={cx(styles.mark, size === "lg" && styles.large)} />;
}
