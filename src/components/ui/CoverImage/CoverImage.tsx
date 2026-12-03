import Image, { type ImageProps } from "next/image";
import { ImageOff } from "lucide-react";
import { cx } from "@/utils/cx";
import styles from "./CoverImage.module.scss";

type Props = Omit<ImageProps, "src" | "fill"> & { src: string };

export function CoverImage({ src, alt, className, ...props }: Props) {
  if (!src) {
    return (
      <div className={styles.placeholder}>
        <ImageOff aria-hidden size={32} />
      </div>
    );
  }
  return <Image src={src} alt={alt} fill unoptimized={src.startsWith("http://")} className={cx(styles.image, className)} {...props} />;
}
