import React, { useState } from 'react';
import type { Language, WeddingConfig } from '../../config/types';
import { FloralDivider } from '../ScallopedArchFrame';
import { OptimizedImage } from '../ui/OptimizedImage';
import { Lightbox } from '../ui/Lightbox';

interface GallerySectionProps {
  config: WeddingConfig;
  language: Language;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ config, language }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (!config.gallery || config.gallery.length === 0) return null;

  return (
    <section id="gallery" className="px-4 py-16 sm:px-8 sm:py-24 blush-silk-texture">
      <div className="mx-auto max-w-6xl">
        <header className="text-center" data-reveal>
          <h2 className="font-heading italic text-3xl sm:text-4xl md:text-5xl text-ink">
            {config.ui.sectionHeadings.gallery[language]}
          </h2>
          <FloralDivider className="mt-4" />
        </header>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 items-stretch">
          {config.gallery.map((photo, index) => {
            // Balanced magazine editorial spread for 4 photos (7/5 then 5/7) — zero orphan slots
            const isFour = config.gallery.length === 4;
            const spanClass = isFour
              ? index === 0 || index === 3
                ? 'lg:col-span-7'
                : 'lg:col-span-5'
              : 'lg:col-span-4';

            return (
              <button
                key={`${photo.baseName}-${index}`}
                type="button"
                data-reveal
                onClick={() => setActiveIndex(index)}
                className={`group relative overflow-hidden p-2 rounded-sm text-left transition-all hover:shadow-xl focus-visible:outline-2 focus-visible:outline-gold-deep heirloom-photo-frame ${spanClass}`}
                aria-label={photo.alt[language]}
              >
                <div className="aspect-[4/3] lg:aspect-auto lg:h-[360px] w-full overflow-hidden bg-sage/20">
                  <OptimizedImage
                    weddingSlug={config.slug}
                    image={photo}
                    language={language}
                    sizes={
                      isFour && (index === 0 || index === 3)
                        ? '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 58vw'
                        : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 42vw'
                    }
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {activeIndex !== null && (
        <Lightbox
          weddingSlug={config.slug}
          images={config.gallery}
          activeIndex={activeIndex}
          language={language}
          labels={{
            close: config.ui.labels.lightboxClose[language],
            prev: config.ui.labels.lightboxPrev[language],
            next: config.ui.labels.lightboxNext[language],
          }}
          onClose={() => setActiveIndex(null)}
          onSelect={setActiveIndex}
        />
      )}
    </section>
  );
};
