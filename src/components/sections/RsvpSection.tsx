import React, { useMemo, useState } from 'react';
import { CheckCircle2, Info } from 'lucide-react';
import type { Language, WeddingConfig } from '../../config/types';
import { createRsvpAdapter } from '../../adapters/rsvpAdapter';
import { FloralDivider, ScallopedArchFrame } from '../ScallopedArchFrame';

interface RsvpSectionProps {
  config: WeddingConfig;
  language: Language;
  defaultGuestName: string | null;
}

export const RsvpSection: React.FC<RsvpSectionProps> = ({
  config,
  language,
  defaultGuestName,
}) => {
  const adapter = useMemo(
    () => createRsvpAdapter(config.rsvp.mode, config.rsvp.supabase),
    [config.rsvp.mode, config.rsvp.supabase]
  );

  const [name, setName] = useState(defaultGuestName ?? '');
  const [attending, setAttending] = useState<boolean>(true);
  const [guestCount, setGuestCount] = useState<number>(2);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{ demo: boolean; attending: boolean } | null>(null);

  if (!config.rsvp.enabled) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError(config.ui.labels.rsvpErrorRequired[language]);
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const result = await adapter.submit({
        weddingSlug: config.slug,
        name: trimmed,
        attending,
        guestCount: attending ? guestCount : 0,
        message: message.trim(),
        language,
        submittedAt: new Date().toISOString(),
      });
      if (!result.ok) {
        setError(config.ui.labels.rsvpErrorGeneric[language]);
      } else {
        setSubmitted({ demo: result.demo, attending });
      }
    } catch {
      setError(config.ui.labels.rsvpErrorGeneric[language]);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="rsvp" className="px-4 py-16 sm:px-8 sm:py-24 paper-texture">
      <div className="mx-auto max-w-xl" data-reveal>
        <header className="text-center mb-8">
          <h2 className="font-heading italic text-3xl sm:text-4xl md:text-5xl text-ink">
            {config.ui.sectionHeadings.rsvp[language]}
          </h2>
          {config.rsvp.deadlineLabel?.[language] && (
            <p className="mt-2 font-body text-xs uppercase tracking-[0.2em] text-gold-deep">
              {config.rsvp.deadlineLabel[language]}
            </p>
          )}
          <FloralDivider className="mt-4" />
        </header>

        <ScallopedArchFrame
          variant="wide"
          background="ivory"
          innerClassName="px-6 py-8 sm:px-10 sm:py-10"
        >
          {submitted ? (
            <div className="text-center py-4 space-y-4">
              <CheckCircle2 className="mx-auto h-9 w-9 text-sage-deep" strokeWidth={1.5} />
              <p className="font-heading text-xl sm:text-2xl text-ink">
                {submitted.attending
                  ? config.ui.labels.rsvpThankYouYes[language]
                  : config.ui.labels.rsvpThankYouNo[language]}
              </p>

              {submitted.demo && (
                <div className="mx-auto inline-flex items-center gap-2 rounded-md border border-gold/55 bg-soft-pink/75 px-4 py-2 text-xs text-ink">
                  <Info className="h-3.5 w-3.5 text-gold-deep shrink-0" />
                  <span>{config.ui.labels.demoNotice[language]}</span>
                </div>
              )}

              <div className="pt-3">
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="font-body text-xs uppercase tracking-[0.16em] text-gold-deep underline underline-offset-4 hover:text-ink transition-colors"
                >
                  {config.ui.buttons.submitAnother[language]}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {config.rsvp.mode === 'demo' && (
                <div className="flex items-start gap-2 rounded-sm border border-gold/45 bg-soft-pink/60 px-3.5 py-2.5 text-xs text-ink">
                  <Info className="mt-0.5 h-3.5 w-3.5 text-gold-deep shrink-0" />
                  <span>{config.ui.labels.demoNotice[language]}</span>
                </div>
              )}

              {/* Name */}
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="block font-body text-[11px] uppercase tracking-[0.18em] text-ink-muted mb-2"
                >
                  {config.ui.labels.guestName[language]} *
                </label>
                <input
                  id="rsvp-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={config.ui.labels.guestNamePlaceholder[language]}
                  className="w-full border border-gold/55 bg-ivory px-4 py-3 font-body text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold-deep focus:outline-none rounded-sm"
                />
              </div>

              {/* Attendance radio pills */}
              <fieldset>
                <legend className="block font-body text-[11px] uppercase tracking-[0.18em] text-ink-muted mb-2.5">
                  {config.ui.labels.attendance[language]}
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    aria-pressed={attending}
                    onClick={() => setAttending(true)}
                    className={`rounded-sm border px-4 py-3 font-heading text-base transition-colors ${
                      attending
                        ? 'border-sage-deep bg-sage/50 text-ink font-medium'
                        : 'border-gold/45 bg-ivory text-ink-muted hover:bg-soft-pink/40'
                    }`}
                  >
                    {config.ui.labels.attendingYes[language]}
                  </button>
                  <button
                    type="button"
                    aria-pressed={!attending}
                    onClick={() => setAttending(false)}
                    className={`rounded-sm border px-4 py-3 font-heading text-base transition-colors ${
                      !attending
                        ? 'border-gold-deep bg-blush/70 text-ink font-medium'
                        : 'border-gold/45 bg-ivory text-ink-muted hover:bg-soft-pink/40'
                    }`}
                  >
                    {config.ui.labels.attendingNo[language]}
                  </button>
                </div>
              </fieldset>

              {/* Optional Guest Count */}
              {config.rsvp.showGuestCount && attending && (
                <div>
                  <label
                    htmlFor="rsvp-guests"
                    className="block font-body text-[11px] uppercase tracking-[0.18em] text-ink-muted mb-2"
                  >
                    {config.ui.labels.guestCount[language]}
                  </label>
                  <select
                    id="rsvp-guests"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    className="w-full border border-gold/55 bg-ivory px-4 py-3 font-body text-sm text-ink focus:border-gold-deep focus:outline-none rounded-sm"
                  >
                    {Array.from({ length: config.rsvp.maxGuests }, (_, i) => i + 1).map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Optional Message */}
              {config.rsvp.showMessage && (
                <div>
                  <label
                    htmlFor="rsvp-message"
                    className="block font-body text-[11px] uppercase tracking-[0.18em] text-ink-muted mb-2"
                  >
                    {config.ui.labels.message[language]}
                  </label>
                  <textarea
                    id="rsvp-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={config.ui.labels.messagePlaceholder[language]}
                    className="w-full border border-gold/55 bg-ivory px-4 py-3 font-body text-sm text-ink placeholder:text-ink-muted/60 focus:border-gold-deep focus:outline-none rounded-sm resize-y"
                  />
                </div>
              )}

              {error && (
                <p role="alert" className="text-xs font-body text-[#8B3A3A]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full rounded-full border border-gold bg-sage/65 px-6 py-3.5 font-body text-xs uppercase tracking-[0.22em] text-ink hover:bg-sage/85 disabled:opacity-60 transition-colors"
              >
                {submitting
                  ? config.ui.buttons.submittingRsvp[language]
                  : config.ui.buttons.submitRsvp[language]}
              </button>
            </form>
          )}
        </ScallopedArchFrame>
      </div>
    </section>
  );
};
