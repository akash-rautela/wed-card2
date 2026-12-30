import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import type { Language, WeddingConfig } from '../../config/types';
import { FloralDivider } from '../ScallopedArchFrame';
import { OptimizedImage } from '../ui/OptimizedImage';

interface VenueSectionProps {
  config: WeddingConfig;
  language: Language;
}

export const VenueSection: React.FC<VenueSectionProps> = ({ config, language }) => {
  const { venue } = config;
  if (!venue?.name) return null;

  return (
    <section id="venue" className="px-4 py-16 sm:px-8 sm:py-24 paper-texture">
      <div className="mx-auto max-w-5xl">
        <header className="text-center" data-reveal>
          <h2 className="font-heading italic text-3xl sm:text-4xl md:text-5xl text-ink">
            {config.ui.sectionHeadings.venue[language]}
          </h2>
          <FloralDivider className="mt-4" />
        </header>

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 items-center">
          {/* Venue photo in arched frame */}
          {venue.photo && (
            <div data-reveal className="mx-auto w-full max-w-[380px] p-2.5 rounded-t-[196px] rounded-b-md heirloom-photo-frame">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-t-[184px] rounded-b-[2px] bg-sage/20 shadow-inner">
                <OptimizedImage
                  weddingSlug={config.slug}
                  image={venue.photo}
                  language={language}
                  sizes="(max-width: 768px) 90vw, 380px"
                />
              </div>
            </div>
          )}

          {/* Venue details */}
          <div
            data-reveal
            className={`text-center md:text-left ${!venue.photo ? 'md:col-span-2 md:text-center max-w-xl mx-auto' : ''}`}
          >
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-soft-pink/70 text-gold-deep mb-4">
              <MapPin className="h-4 w-4" />
            </div>
            <h3 className="font-display text-3xl sm:text-4xl text-ink leading-tight">
              {venue.name}
            </h3>
            {venue.subVenue && (
              <p className="mt-1.5 font-heading italic text-lg text-gold-deep">
                {venue.subVenue}
              </p>
            )}
            <address className="mt-4 not-italic font-body text-sm sm:text-base text-ink-muted leading-relaxed">
              <div>{venue.address}</div>
              <div>{venue.city}</div>
            </address>
            {venue.note?.[language] && (
              <p className="mt-5 font-body text-sm text-ink-muted/90 leading-relaxed max-w-md mx-auto md:mx-0">
                {venue.note[language]}
              </p>
            )}
            {venue.mapUrl && (
              <div className="mt-7">
                <a
                  href={venue.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gold bg-sage/40 px-6 py-3 font-body text-xs uppercase tracking-[0.18em] text-ink hover:bg-sage/60 transition-colors"
                >
                  <Navigation className="h-3.5 w-3.5 text-sage-deep" />
                  <span>{config.ui.buttons.openMaps[language]}</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
