import { useState, type CSSProperties } from "react";
import type { ResponsiveAsset } from "@/config/wedding";

interface ResponsiveImageProps {
  asset: ResponsiveAsset;
  alt: string;
  /** High-priority hero images load eagerly with fetchPriority="high" */
  priority?: boolean;
  /** Enables gentle opacity fade-in upon decode for below-the-fold photos */
  progressive?: boolean;
  className?: string;
  pictureClassName?: string;
  style?: CSSProperties;
  ariaHidden?: boolean;
}

/**
 * Progressive multi-format <picture> renderer serving AVIF -> WebP -> JPEG/PNG
 * with intrinsic dimensions, async decoding, responsive srcSet/sizes, and priority hints.
 */
export function ResponsiveImage({
  asset,
  alt,
  priority = false,
  progressive = false,
  className = "h-full w-full object-cover",
  pictureClassName = "block h-full w-full",
  style,
  ariaHidden = false,
}: ResponsiveImageProps) {
  const [loaded, setLoaded] = useState(priority || !progressive);

  return (
    <picture className={pictureClassName}>
      <source type="image/avif" srcSet={asset.avifSrcSet} sizes={asset.sizes} />
      <source type="image/webp" srcSet={asset.webpSrcSet} sizes={asset.sizes} />
      <img
        src={asset.fallback}
        width={asset.width}
        height={asset.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        alt={alt}
        aria-hidden={ariaHidden || undefined}
        style={style}
        onLoad={progressive && !loaded ? () => setLoaded(true) : undefined}
        className={`${className} ${
          progressive
            ? `transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`
            : ""
        }`}
      />
    </picture>
  );
}
