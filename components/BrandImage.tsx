'use client';

import React, { useState } from 'react';

/**
 * `<img>` with a branded fallback.
 *
 * Every photograph in the prototype is a remote placeholder (open item O5). If
 * the CDN id ever 404s — or the reader is offline on a 2G link — a bare `<img>`
 * paints an empty frame with an alt-text stub, which reads as a broken page.
 * This keeps the same element and classes, and swaps in a local brand panel
 * instead of leaving a hole.
 *
 * Deliberately not `next/image`: the sources are arbitrary remote placeholders
 * outside the optimizer's configured hosts on some pages, and the prototype's
 * low-bandwidth target makes the plain element the safer default (docs/07 §0).
 */
export default function BrandImage({
  src,
  alt,
  onError,
  ...rest
}: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);
  const showFallback = failed || !src;

  return (
    <img
      {...rest}
      alt={alt}
      src={showFallback ? '/brand/image-fallback.svg' : src}
      data-fallback={showFallback ? 'true' : undefined}
      onError={(event) => {
        setFailed(true);
        onError?.(event);
      }}
    />
  );
}
