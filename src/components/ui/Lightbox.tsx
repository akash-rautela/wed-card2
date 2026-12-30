import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ImageRef, Language } from '../../config/types';

interface LightboxProps {
  weddingSlug: string;
  images: ImageRef[];
  activeIndex: number;
  language: Language;
  labels: {
    close: string;
    prev: string;
    next: string;
  };
  onClose: () => void;
  onSelect: (index: number) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  weddingSlug,
  images,
  activeIndex,
  language,
  labels,
  onClose,
  onSelect,
}) => {
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const count = images.length;
  const current = images[activeIndex];

  const goPrev = () => onSelect((activeIndex - 1 + count) % count);
  const goNext = () => onSelect((activeIndex + 1) % count);

  useEffect(() => {
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onSelect((activeIndex - 1 + count) % count);
      if (e.key === 'ArrowRight') onSelect((activeIndex + 1) % count);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, count, onClose, onSelect]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 48) {
      if (delta > 0) goPrev();
      else goNext();
    }
    touchStartX.current = null;
  };

  if (!current) return null;
  const fullSrc = `/optimized/${weddingSlug}/${current.baseName}-1200.webp`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.alt[language]}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#2E2927]/95 p-4 sm:p-8"
    >
      {/* Top bar */}
      <div
        className="absolute inset-x-0 top-0 flex items-center justify-between px-4 py-4 sm:px-6"
        style={{ paddingTop: 'max(1rem, env(safe-area-inset-top))' }}
        onClick={(e) => e.stopPropagation()}
      >
        <span className="font-body text-xs tracking-[0.2em] text-ivory/80">
          {activeIndex + 1} / {count}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={labels.close}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/35 text-ivory hover:bg-ivory/15 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Main image */}
      <div
        className="relative flex max-h-[78dvh] max-w-[92vw] items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={fullSrc}
          alt={current.alt[language]}
          className="max-h-[78dvh] max-w-[92vw] rounded-sm border border-gold/40 object-contain shadow-2xl"
        />
      </div>

      {/* Caption */}
      <p className="mt-4 max-w-xl text-center font-heading italic text-sm sm:text-base text-ivory/90 px-4">
        {current.alt[language]}
      </p>

      {/* Navigation arrows */}
      {count > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goPrev();
            }}
            aria-label={labels.prev}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 bg-[#2E2927]/55 text-ivory hover:bg-ivory/20 transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goNext();
            }}
            aria-label={labels.next}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 bg-[#2E2927]/55 text-ivory hover:bg-ivory/20 transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}
    </div>
  );
};
