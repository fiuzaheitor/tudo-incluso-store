import Link from "next/link";
import styles from "./SectionHeader.module.scss";

export function SectionHeader({ title, text, href, link }: { title: string; text?: string; href?: string; link?: string }) {
  return (
    <div className={styles.header}>
      <div>
        <h2 className={styles.title}>{title}</h2>
        {text && <p className={styles.text}>{text}</p>}
      </div>
      {href && (
        <Link href={href} className={styles.link}>
          {link}
        </Link>
      )}
    </div>
  );
}
