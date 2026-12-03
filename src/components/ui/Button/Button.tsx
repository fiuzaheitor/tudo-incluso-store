import Link from "next/link";
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from "react";
import { cx } from "@/utils/cx";
import styles from "./Button.module.scss";

type Base = { variant?: "primary" | "ghost" | "highlight"; block?: boolean; className?: string; children: ReactNode };
type LinkProps = Base & Omit<ComponentProps<typeof Link>, "className" | "children">;
type NativeProps = Base & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & { href?: undefined };

export function Button({ variant = "primary", block = false, className, ...props }: LinkProps | NativeProps) {
  const classes = cx(styles.button, styles[variant], block && styles.block, className);
  if (props.href !== undefined) return <Link {...(props as LinkProps)} className={classes} />;
  return <button type="button" {...(props as NativeProps)} className={classes} />;
}
