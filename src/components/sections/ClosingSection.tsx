import React from 'react';
import { RotateCcw } from 'lucide-react';
import type { Language, WeddingConfig } from '../../config/types';
import { FloralDivider, MonogramCrest } from '../ScallopedArchFrame';

interface ClosingSectionProps {
  config: WeddingConfig;
  language: Language;
  onReplayEntrance: () => void;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({
  config,
  language,
  onReplayEntrance,
}) => {
  const firstPerson = config.couple.displayOrder === 'bride-first' ? config.couple.bride : config.couple.groom;
  const secondPerson = config.couple.displayOrder === 'bride-first' ? config.couple.groom : config.couple.bride;
  const initials = `${firstPerson.name.charAt(0)}&${secondPerson.name.charAt(0)}`;

  return (
    <footer className="px-4 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-24 blush-silk-texture text-center">
      <div className="mx-auto max-w-xl" data-reveal>
        <MonogramCrest initials={initials} />

        <p className="mt-7 font-heading italic text-2xl sm:text-3xl text-ink leading-snug">
          {config.closing.message[language]}
        </p>

        <FloralDivider className="my-7" />

        <h2 className="font-display text-3xl sm:text-4xl text-ink">
          {firstPerson.name} &amp; {secondPerson.name}
        </h2>
        <p className="mt-2 font-body text-xs uppercase tracking-[0.26em] text-gold-deep">
          {config.date.shortDateLabel}
        </p>

        <div className="mt-8 space-y-1.5">
          <p className="font-body text-[11px] uppercase tracking-[0.2em] text-gold-deep">
            {config.closing.blessingsHeading[language]}
          </p>
          {config.closing.familySignature && (
            <p className="font-heading text-lg sm:text-xl text-ink">
              {config.closing.familySignature}
            </p>
          )}
          {config.closing.blessingsText?.[language] && (
            <p className="mx-auto pt-2 max-w-sm font-heading italic text-sm sm:text-base text-ink-muted">
              {config.closing.blessingsText[language]}
            </p>
          )}
        </div>

        {config.couple.hashtag && (
          <p className="mt-7 font-body text-xs tracking-[0.18em] text-ink-muted">
            {config.couple.hashtag}
          </p>
        )}

        <div className="mt-10 pt-6 border-t border-gold/25">
          <button
            type="button"
            onClick={onReplayEntrance}
            className="inline-flex items-center gap-1.5 rounded-full border border-gold/55 bg-ivory/85 px-4 py-2 font-body text-[11px] uppercase tracking-[0.16em] text-ink-muted hover:text-ink hover:bg-ivory transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
            <span>{config.ui.replayEntrance[language]}</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
