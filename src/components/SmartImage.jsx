import React, { useState } from 'react';
import { resolveAssetPath } from '../utils/asset';
import { HeartSvg } from './SvgArtwork';

/**
 * Lazy-loaded image with a pretty blush/floral fallback when a photo file is missing.
 */
export default function SmartImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Memory Placeholder',
  eager = false,
}) {
  const resolvedSrc = resolveAssetPath(src);
  const [failed, setFailed] = useState(!resolvedSrc);

  if (failed || !resolvedSrc) {
    return (
      <div
        className={`flex flex-col items-center justify-center text-center p-4 bg-gradient-to-br from-blush via-cream to-blush-deep/60 border border-rose-soft/30 ${className}`}
        role="img"
        aria-label={alt || fallbackTitle}
      >
        <div className="w-12 h-12 rounded-full bg-white/80 flex items-center justify-center shadow-sm mb-2">
          <HeartSvg className="w-6 h-6" color="#EC5B89" />
        </div>
        <p className="font-script text-lg text-berry leading-snug">{fallbackTitle}</p>
        <p className="text-xs text-berry-muted mt-1 max-w-[22ch]">
          Add your photo to <code className="text-[11px] bg-white/70 px-1.5 py-0.5 rounded">public/photos/</code>
        </p>
      </div>
    );
  }

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
