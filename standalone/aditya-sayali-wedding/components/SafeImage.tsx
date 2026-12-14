"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";

interface SafeImageProps extends Omit<ImageProps, "onError"> {
  fallbackLabel?: string;
}

export function SafeImage({
  fallbackLabel = "",
  className = "",
  alt,
  ...rest
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center rounded-xl border border-puneri-gold/25 bg-puneri-surface/60 text-xs text-puneri-muted ${className}`}
      >
        {fallbackLabel || alt}
      </div>
    );
  }

  return (
    <Image
      {...rest}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
