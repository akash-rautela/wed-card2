import React, { useState } from 'react';
import { Calendar, Clock, MapPin, Sparkles, Download, ExternalLink } from 'lucide-react';
import type { Language, WeddingConfig, WeddingEvent } from '../../config/types';
import { FloralDivider, ScallopedArchFrame } from '../ScallopedArchFrame';
import { OptimizedImage } from '../ui/OptimizedImage';
import { buildGoogleCalendarUrl, downloadIcsFile, resolveEventVenue } from '../../utils/calendar';

interface EventsSectionProps {
  config: WeddingConfig;
  language: Language;
}

const EventCard: React.FC<{
  event: WeddingEvent;
  config: WeddingConfig;
  language: Language;
}> = ({ event, config, language }) => {
  const [calendarOpen, setCalendarOpen] = useState(false);
  const venue = resolveEventVenue(event, config.venue);
  const coupleLabel = `${config.couple.bride.name} & ${config.couple.groom.name}`;
  const googleUrl = buildGoogleCalendarUrl(event, config.venue, coupleLabel, language);

  return (
    <article data-reveal className="h-full">
      <ScallopedArchFrame
        variant="card"
        background="blush"
        className="h-full"
        innerClassName="flex flex-col h-full px-5 py-6 sm:px-7 sm:py-8 text-center"
      >
        {event.photo && (
          <div className="mx-auto mb-6 w-full max-w-[300px] p-2 rounded-t-[146px] rounded-b-md heirloom-photo-frame">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-t-[136px] rounded-b-[2px] bg-sage/20 shadow-inner">
              <OptimizedImage
                weddingSlug={config.slug}
                image={event.photo}
                language={language}
                sizes="(max-width: 768px) 84vw, (max-width: 1280px) 42vw, 320px"
              />
            </div>
          </div>
        )}

        <h3 className="font-display text-3xl sm:text-[2.15rem] text-ink leading-tight">
          {event.title[language]}
        </h3>

        {event.subtitle?.[language] && (
          <p className="mt-1 font-heading italic text-base text-ink-muted">
            {event.subtitle[language]}
          </p>
        )}

        <div className="my-4 flex justify-center" aria-hidden="true">
          <span className="h-px w-10 bg-gold/60" />
          <span className="mx-2 h-1.5 w-1.5 rounded-full bg-gold" />
          <span className="h-px w-10 bg-gold/60" />
        </div>

        <div className="space-y-2.5 text-sm text-ink">
          <p className="flex items-center justify-center gap-2 font-body tracking-[0.08em] uppercase text-xs font-medium">
            <Calendar className="h-3.5 w-3.5 text-gold-deep shrink-0" />
            <span>{event.dateLabel[language]}</span>
          </p>
          <p className="flex items-center justify-center gap-2 font-heading text-base text-ink-muted">
            <Clock className="h-3.5 w-3.5 text-gold-deep shrink-0" />
            <span>{event.timeLabel[language]}</span>
          </p>
          <div className="pt-1 flex flex-col items-center">
            <p className="flex items-center justify-center gap-1.5 font-heading text-base font-medium text-ink">
              <MapPin className="h-3.5 w-3.5 text-gold-deep shrink-0" />
              <span>{venue.subVenue || venue.name}</span>
            </p>
            {venue.subVenue && (
              <p className="font-body text-xs text-ink-muted">{venue.name}</p>
            )}
          </div>
        </div>

        {event.dressCode?.[language] && (
          <div className="mt-5 pt-4 border-t border-gold/25">
            <p className="inline-flex items-center gap-1.5 font-body text-[11px] uppercase tracking-[0.2em] text-gold-deep">
              <Sparkles className="h-3 w-3" />
              <span>{config.ui.labels.dressCode[language]}</span>
            </p>
            <p className="mt-1 font-heading italic text-base text-ink-muted">
              {event.dressCode[language]}
            </p>
          </div>
        )}

        {event.note?.[language] && (
          <p className="mt-4 font-body text-xs leading-relaxed text-ink-muted max-w-xs mx-auto">
            {event.note[language]}
          </p>
        )}

        {/* Actions */}
        <div className="mt-auto pt-6 flex flex-col items-center gap-2.5">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {venue.mapUrl && (
              <a
                href={venue.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/70 bg-ivory/90 px-4 py-2 font-body text-[11px] uppercase tracking-[0.14em] text-ink hover:bg-ivory transition-colors"
              >
                <MapPin className="h-3.5 w-3.5 text-gold-deep" />
                <span>{config.ui.buttons.directions[language]}</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => setCalendarOpen((v) => !v)}
              aria-expanded={calendarOpen}
              className="inline-flex items-center gap-1.5 rounded-full border border-sage-dark/80 bg-sage/35 px-4 py-2 font-body text-[11px] uppercase tracking-[0.14em] text-ink hover:bg-sage/55 transition-colors"
            >
              <Calendar className="h-3.5 w-3.5 text-sage-deep" />
              <span>{config.ui.buttons.addToCalendar[language]}</span>
            </button>
          </div>

          {calendarOpen && (
            <div className="mt-1 flex flex-wrap items-center justify-center gap-2 rounded-lg border border-gold/40 bg-ivory/95 px-3 py-2 text-xs">
              <a
                href={googleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2 py-1 font-body text-ink hover:text-gold-deep transition-colors"
              >
                <ExternalLink className="h-3 w-3" />
                <span>{config.ui.buttons.googleCalendar[language]}</span>
              </a>
              <span className="text-gold/60" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() =>
                  downloadIcsFile(event, config.venue, coupleLabel, config.slug, language)
                }
                className="inline-flex items-center gap-1 px-2 py-1 font-body text-ink hover:text-gold-deep transition-colors"
              >
                <Download className="h-3 w-3" />
                <span>{config.ui.buttons.downloadIcs[language]}</span>
              </button>
            </div>
          )}
        </div>
      </ScallopedArchFrame>
    </article>
  );
};

export const EventsSection: React.FC<EventsSectionProps> = ({ config, language }) => {
  if (!config.events || config.events.length === 0) return null;

  return (
    <section id="events" className="px-4 py-16 sm:px-8 sm:py-24 blush-silk-texture">
      <div className="mx-auto max-w-6xl">
        <header className="text-center" data-reveal>
          <h2 className="font-heading italic text-3xl sm:text-4xl md:text-5xl text-ink">
            {config.ui.sectionHeadings.events[language]}
          </h2>
          <FloralDivider className="mt-4" />
        </header>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:flex lg:flex-wrap lg:justify-center lg:items-stretch lg:gap-7">
          {config.events.map((event) => (
            <div key={event.id} className="w-full lg:w-[calc(33.333%-1.2rem)] flex flex-col">
              <EventCard event={event} config={config} language={language} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
