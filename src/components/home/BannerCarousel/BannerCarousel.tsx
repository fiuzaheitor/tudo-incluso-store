"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/Button/Button";
import { CoverImage } from "@/components/ui/CoverImage/CoverImage";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { Banner } from "@/types/api";
import { cx } from "@/utils/cx";
import styles from "./BannerCarousel.module.scss";

export function BannerCarousel({ banners }: { banners: Banner[] }) {
  const [index, setIndex] = useState(0);
  const [stopped, setStopped] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const total = banners.length;
  const canRotate = total > 1 && !reducedMotion;
  const rotating = canRotate && !stopped;
  const go = (i: number) => setIndex((i + total) % total);

  return (
    <section aria-roledescription="carrossel" aria-label="Promoções" className={styles.carousel}>
      <div aria-live={rotating ? "off" : "polite"} className={styles.slides}>
        {banners.map((banner, i) => (
          <div
            key={banner.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${total}`}
            inert={i !== index}
            className={cx(styles.slide, i === index ? styles.active : styles.inactive)}
          >
            <div className={styles.media}>
              <CoverImage
                src={banner.imageUrl}
                alt=""
                sizes="(min-width: 1280px) 1232px, (min-width: 768px) 100vw, 1px"
                className={styles.image}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
              />
              <div aria-hidden className={styles.shade} />
            </div>
            <div className={styles.content}>
              <h2 className={styles.title}>{banner.title}</h2>
              <p className={styles.subtitle}>{banner.subtitle}</p>
              {banner.ctaHref && banner.ctaLabel && (
                <Button href={banner.ctaHref} variant="highlight" className={styles.cta}>
                  {banner.ctaLabel}
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
      {total > 1 && (
        <div className={styles.controls}>
          {canRotate && (
            <button
              type="button"
              onClick={() => setStopped(!stopped)}
              aria-label={stopped ? "Retomar apresentação" : "Pausar apresentação"}
              className={styles.control}
            >
              {stopped ? <Play aria-hidden size={16} /> : <Pause aria-hidden size={16} />}
            </button>
          )}
          <div className={styles.dots}>
            {banners.map((banner, i) => (
              <button
                key={banner.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`Mostrar banner ${i + 1}: ${banner.title}`}
                aria-current={i === index ? "true" : undefined}
                className={styles.dot}
              >
                <span className={styles.track}>
                  <span
                    onAnimationEnd={() => go(index + 1)}
                    className={cx(styles.fill, i !== index ? styles.idle : rotating && styles.running)}
                  />
                </span>
              </button>
            ))}
          </div>
          <span aria-hidden className={styles.counter}>
            {index + 1}/{total}
          </span>
          <button type="button" onClick={() => go(index - 1)} aria-label="Banner anterior" className={styles.control}>
            <ChevronLeft aria-hidden size={16} />
          </button>
          <button type="button" onClick={() => go(index + 1)} aria-label="Próximo banner" className={styles.control}>
            <ChevronRight aria-hidden size={16} />
          </button>
        </div>
      )}
    </section>
  );
}
