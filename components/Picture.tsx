import type { CSSProperties } from "react";
import manifest from "@/lib/images.json";

export type ImageName = keyof typeof manifest;

type Props = {
  name: ImageName;
  alt: string;
  /** CSS sizes hint so the browser picks the smallest sufficient file. */
  sizes?: string;
  priority?: boolean;
  /** Drift the photo ±N% inside its frame while scrolling (see Motion). */
  parallax?: number;
  className?: string;
  style?: CSSProperties;
};

/** Responsive WebP image built by scripts/optimize-images.mjs. */
export default function Picture({ name, alt, sizes = "100vw", priority, parallax, className, style }: Props) {
  const m = manifest[name];
  const srcSet = m.widths.map((w) => `/images/${name}-${w}.webp ${w}w`).join(", ");
  const fallback = m.widths[Math.min(2, m.widths.length - 1)];
  return (
    <img
      className={className}
      src={`/images/${name}-${fallback}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={m.w}
      height={m.h}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      data-parallax={parallax}
      style={{ backgroundColor: m.color, ...style }}
    />
  );
}
