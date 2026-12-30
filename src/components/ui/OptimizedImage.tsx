import React from 'react';
import type { ImageRef, Language } from '../../config/types';

interface OptimizedImageProps {
  weddingSlug: string;
  image: ImageRef;
  language: Language;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Renders responsive WebP `<picture>` with pre-built widths (`480w`, `800w`, `1200w`)
 * and intrinsic aspect ratio to prevent layout shifts (CLS = 0).
 */
export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  weddingSlug,
  image,
  language,
  className = '',
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
}) => {
  const widths = image.widths ?? [480, 800, 1200];
  const basePath = `/optimized/${weddingSlug}/${image.baseName}`;
  const webpSrcSet = widths.map((w) => `${basePath}-${w}.webp ${w}w`).join(', ');
  const fallbackSrc = `${basePath}-800.jpg`;

  return (
    <picture className="block h-full w-full">
      <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
      <img
        src={fallbackSrc}
        alt={image.alt[language]}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        style={{ objectPosition: image.objectPosition ?? '50% 50%' }}
        className={`h-full w-full object-cover ${className}`}
      />
    </picture>
  );
};
