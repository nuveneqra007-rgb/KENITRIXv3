'use client';

import { useState } from 'react';

interface ProductImageProps {
  src: string;
  alt: string;
  fallbackLabel?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  onDarkSurface?: boolean;
}

export function ProductImage({
  src,
  alt,
  fallbackLabel = 'KINETIX',
  className = '',
  imgClassName = '',
  priority = false,
  onDarkSurface = false,
}: ProductImageProps) {
  void onDarkSurface;
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-[#F1F1EC] text-xs font-medium uppercase tracking-wider text-[#5A5A56] select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        {fallbackLabel}
      </div>
    );
  }

  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        onError={() => setFailed(true)}
        className={`h-full w-full object-contain object-center select-none ${imgClassName}`}
      />
    </div>
  );
}
