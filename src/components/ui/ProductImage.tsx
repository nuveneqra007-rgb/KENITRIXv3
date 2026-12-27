'use client';

import { useState } from 'react';

const WHITE_STUDIO_BG = new Set(['/images/real/nordic-omega3.jpg']);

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
  const [failed, setFailed] = useState(false);
  const needsMultiply = WHITE_STUDIO_BG.has(src) && !onDarkSurface;

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-[#EAE6DF] text-xs font-mono uppercase tracking-wider text-[#57534E] select-none ${className}`}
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
        className={`h-full w-full object-contain object-center select-none ${
          needsMultiply ? 'mix-blend-multiply' : ''
        } ${imgClassName}`}
      />
    </div>
  );
}
