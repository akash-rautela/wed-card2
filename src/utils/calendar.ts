import type { Language, VenueConfig, WeddingEvent } from '../config/types';

function formatUtcCompact(iso: string): string {
  const date = new Date(iso);
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

function resolveEndIso(event: WeddingEvent): string {
  if (event.endIso) return event.endIso;
  const end = new Date(new Date(event.startIso).getTime() + 3 * 60 * 60 * 1000);
  return end.toISOString();
}

export function resolveEventVenue(event: WeddingEvent, defaultVenue: VenueConfig): VenueConfig {
  if (!event.venueOverride) return defaultVenue;
  return {
    ...defaultVenue,
    ...event.venueOverride,
  };
}

export function buildGoogleCalendarUrl(
  event: WeddingEvent,
  defaultVenue: VenueConfig,
  coupleLabel: string,
  language: Language
): string {
  const venue = resolveEventVenue(event, defaultVenue);
  const start = formatUtcCompact(event.startIso);
  const end = formatUtcCompact(resolveEndIso(event));
  const title = `${coupleLabel} — ${event.title[language]}`;
  const locationParts = [venue.subVenue, venue.name, venue.address, venue.city].filter(Boolean);
  const detailsParts = [event.subtitle?.[language], event.note?.[language]].filter(Boolean);

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${start}/${end}`,
    details: detailsParts.join('\n\n'),
    location: locationParts.join(', '),
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(
  event: WeddingEvent,
  defaultVenue: VenueConfig,
  coupleLabel: string,
  weddingSlug: string,
  language: Language
): void {
  const venue = resolveEventVenue(event, defaultVenue);
  const start = formatUtcCompact(event.startIso);
  const end = formatUtcCompact(resolveEndIso(event));
  const now = formatUtcCompact(new Date().toISOString());
  const title = `${coupleLabel} — ${event.title[language]}`;
  const location = [venue.subVenue, venue.name, venue.address, venue.city].filter(Boolean).join(', ');
  const description = [event.subtitle?.[language], event.note?.[language]].filter(Boolean).join('\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Heirloom Wedding Invitation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${weddingSlug}-${event.id}@invitation.local`,
    `DTSTAMP:${now}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:${escapeIcsText(title)}`,
    `LOCATION:${escapeIcsText(location)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${weddingSlug}-${event.id}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
