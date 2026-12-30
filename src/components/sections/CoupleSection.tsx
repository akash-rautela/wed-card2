import React from 'react';
import type { Language, PersonProfile, WeddingConfig } from '../../config/types';
import { FloralDivider } from '../ScallopedArchFrame';
import { OptimizedImage } from '../ui/OptimizedImage';

interface CoupleSectionProps {
  config: WeddingConfig;
  language: Language;
}

const PersonCard: React.FC<{
  person: PersonProfile;
  weddingSlug: string;
  language: Language;
}> = ({ person, weddingSlug, language }) => (
  <article className="flex flex-col items-center text-center" data-reveal>
    {person.photo && (
      <div className="w-full max-w-[320px] p-2.5 rounded-t-[164px] rounded-b-md heirloom-photo-frame">
        <div className="aspect-[3/4] w-full overflow-hidden rounded-t-[152px] rounded-b-[2px] bg-soft-pink/60 shadow-inner">
          <OptimizedImage
            weddingSlug={weddingSlug}
            image={person.photo}
            language={language}
            sizes="(max-width: 768px) 80vw, 320px"
            priority
          />
        </div>
      </div>
    )}
    <p className="mt-6 font-body text-[11px] uppercase tracking-[0.24em] text-gold-deep">
      {person.role[language]}
    </p>
    <h3 className="mt-1.5 font-display text-3xl sm:text-4xl text-ink tracking-tight">
      {person.name}
    </h3>
    <p className="mt-2 font-heading text-sm sm:text-base text-ink-muted">
      {person.parentsLabel[language]} {person.parentsNames}
    </p>
    {person.bio?.[language] && (
      <p className="mt-4 max-w-sm font-body text-sm leading-relaxed text-ink-muted">
        {person.bio[language]}
      </p>
    )}
  </article>
);

export const CoupleSection: React.FC<CoupleSectionProps> = ({ config, language }) => {
  const firstPerson = config.couple.displayOrder === 'bride-first' ? config.couple.bride : config.couple.groom;
  const secondPerson = config.couple.displayOrder === 'bride-first' ? config.couple.groom : config.couple.bride;
  const story = config.couple.story?.filter((s) => s.title[language] || s.description[language]);

  return (
    <section id="couple" className="px-4 py-16 sm:px-8 sm:py-24 paper-texture">
      <div className="mx-auto max-w-5xl">
        <header className="text-center" data-reveal>
          <h2 className="font-heading italic text-3xl sm:text-4xl md:text-5xl text-ink">
            {config.ui.sectionHeadings.couple[language]}
          </h2>
          <FloralDivider className="mt-4" />
        </header>

        {/* Two-column desktop, stacked mobile */}
        <div className="mt-12 grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-12 items-start">
          <PersonCard person={firstPerson} weddingSlug={config.slug} language={language} />
          <PersonCard person={secondPerson} weddingSlug={config.slug} language={language} />
        </div>

        {/* Optional Story Timeline */}
        {story && story.length > 0 && (
          <div className="mt-20 pt-14 border-t border-gold/30">
            <header className="text-center" data-reveal>
              <h3 className="font-heading italic text-2xl sm:text-3xl text-ink">
                {config.ui.sectionHeadings.story[language]}
              </h3>
              <FloralDivider className="mt-3" tone="sage" />
            </header>

            <div className="relative mx-auto mt-12 max-w-2xl space-y-10 pl-8 sm:pl-0">
              {/* Vertical delicate gold thread */}
              <span
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-3 sm:left-1/2 sm:-translate-x-px w-px bg-gold/45"
              />

              {story.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div
                    key={`${item.year}-${idx}`}
                    data-reveal
                    className={`relative sm:grid sm:grid-cols-2 sm:gap-10 items-start ${
                      isEven ? '' : ''
                    }`}
                  >
                    {/* Node dot */}
                    <span
                      aria-hidden="true"
                      className="absolute left-[-23px] top-1.5 sm:left-1/2 sm:-translate-x-1/2 h-3 w-3 rounded-full border border-gold bg-soft-pink"
                    />
                    <div
                      className={
                        isEven
                          ? 'sm:text-right sm:pr-2'
                          : 'sm:col-start-2 sm:text-left sm:pl-2'
                      }
                    >
                      <span className="font-body text-xs tracking-[0.22em] text-gold-deep uppercase">
                        {item.year}
                      </span>
                      <h4 className="mt-1 font-heading text-xl sm:text-2xl text-ink">
                        {item.title[language]}
                      </h4>
                      <p className="mt-2 font-body text-sm leading-relaxed text-ink-muted">
                        {item.description[language]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
