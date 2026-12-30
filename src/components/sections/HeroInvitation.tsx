import React from 'react';
import type { Language, WeddingConfig } from '../../config/types';
import { MonogramCrest, ScallopedArchFrame } from '../ScallopedArchFrame';

interface HeroInvitationProps {
  config: WeddingConfig;
  language: Language;
  guestName: string | null;
}

export const HeroInvitation: React.FC<HeroInvitationProps> = ({
  config,
  language,
  guestName,
}) => {
  const firstPerson = config.couple.displayOrder === 'bride-first' ? config.couple.bride : config.couple.groom;
  const secondPerson = config.couple.displayOrder === 'bride-first' ? config.couple.groom : config.couple.bride;
  const initials = `${firstPerson.name.charAt(0)}&${secondPerson.name.charAt(0)}`;

  return (
    <section
      id="invitation"
      className="relative px-4 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24 md:pt-24 md:pb-28 blush-silk-texture overflow-hidden"
    >
      {/* Subtle architectural arch silhouette behind card on wider viewports */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute inset-x-0 top-0 mx-auto max-w-4xl h-full border-x border-gold/25"
      />

      <div className="relative mx-auto max-w-2xl" data-reveal>
        <ScallopedArchFrame variant="tall" background="ivory" innerClassName="px-6 py-10 sm:px-12 sm:py-14 md:px-16 md:py-16 text-center">
          {/* Sacred invocation */}
          {config.invitation.invocation?.[language] && (
            <p className="font-heading text-xs sm:text-sm tracking-[0.22em] text-gold-deep uppercase">
              {config.invitation.invocation[language]}
            </p>
          )}

          {/* Delicate monogram crest */}
          <div className="mt-5">
            <MonogramCrest initials={initials} />
          </div>

          {/* Optional ?to= personalised greeting — strictly plain text */}
          {guestName && (
            <div className="mt-6 inline-block rounded-full border border-gold/45 bg-soft-pink/75 px-5 py-1.5">
              <p className="font-heading text-sm sm:text-base text-ink">
                {config.invitation.personalGreetingPrefix[language]}{' '}
                <span className="font-semibold">{guestName}</span>
              </p>
            </div>
          )}

          {/* Opening line */}
          <p className="mt-7 font-heading italic text-lg sm:text-xl text-ink-muted">
            {config.invitation.openingLine[language]}
          </p>

          {/* First person + parents */}
          <div className="mt-8">
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-ink tracking-tight leading-tight">
              {firstPerson.name}
            </h2>
            <p className="mt-2 font-body text-[11px] uppercase tracking-[0.2em] text-gold-deep">
              {firstPerson.parentsLabel[language]}
            </p>
            <p className="mt-1 font-heading text-base sm:text-lg text-ink-muted">
              {firstPerson.parentsNames}
            </p>
            {firstPerson.grandparentsNames && (
              <p className="mt-0.5 font-heading italic text-sm text-ink-muted/85">
                {firstPerson.grandparentsNames}
              </p>
            )}
          </div>

          {/* Ampersand */}
          <div className="my-5 font-heading italic text-3xl sm:text-4xl text-gold-deep" aria-hidden="true">
            &amp;
          </div>

          {/* Second person + parents */}
          <div>
            <p className="font-display text-4xl sm:text-5xl md:text-6xl text-ink tracking-tight leading-tight">
              {secondPerson.name}
            </p>
            <p className="mt-2 font-body text-[11px] uppercase tracking-[0.2em] text-gold-deep">
              {secondPerson.parentsLabel[language]}
            </p>
            <p className="mt-1 font-heading text-base sm:text-lg text-ink-muted">
              {secondPerson.parentsNames}
            </p>
            {secondPerson.grandparentsNames && (
              <p className="mt-0.5 font-heading italic text-sm text-ink-muted/85">
                {secondPerson.grandparentsNames}
              </p>
            )}
          </div>

          {/* Request line */}
          <p className="mx-auto mt-8 max-w-md font-heading italic text-base sm:text-lg text-ink-muted leading-relaxed">
            {config.invitation.requestLine[language]}
          </p>

          {/* Hosted by families */}
          {config.invitation.familyNames && config.invitation.familyNames.length > 0 && (
            <div className="mt-8 pt-6 border-t border-gold/30">
              {config.invitation.hostedBy?.[language] && (
                <p className="font-body text-[11px] uppercase tracking-[0.22em] text-gold-deep">
                  {config.invitation.hostedBy[language]}
                </p>
              )}
              <p className="mt-1.5 font-heading text-base sm:text-lg text-ink">
                {config.invitation.familyNames.join('  ·  ')}
              </p>
            </div>
          )}
        </ScallopedArchFrame>
      </div>
    </section>
  );
};
