import { cx } from "@/utils/cx";
import styles from "./Skeleton.module.scss";

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cx(styles.skeleton, className)} />;
}
