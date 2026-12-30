import React, { useEffect, useState } from 'react';
import type { Language, WeddingConfig } from '../../config/types';
import { FloralDivider } from '../ScallopedArchFrame';

interface CountdownSectionProps {
  config: WeddingConfig;
  language: Language;
}

interface TimeParts {
  done: boolean;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeRemaining(targetIso: string): TimeParts {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();
  if (Number.isNaN(targetMs) || diff <= 0) {
    return { done: true, days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { done: false, days, hours, minutes, seconds };
}

export const CountdownSection: React.FC<CountdownSectionProps> = ({ config, language }) => {
  const [time, setTime] = useState<TimeParts>(() => computeRemaining(config.date.weddingIso));

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(computeRemaining(config.date.weddingIso));
    }, 1000);
    return () => window.clearInterval(id);
  }, [config.date.weddingIso]);

  if (!config.countdown.enabled) return null;

  const units = [
    { value: time.days, label: config.ui.labels.countdownDays[language] },
    { value: time.hours, label: config.ui.labels.countdownHours[language] },
    { value: time.minutes, label: config.ui.labels.countdownMinutes[language] },
    { value: time.seconds, label: config.ui.labels.countdownSeconds[language] },
  ];

  return (
    <section id="countdown" className="px-4 py-16 sm:px-8 sm:py-24 jali-surface">
      <div className="mx-auto max-w-3xl text-center" data-reveal>
        <h2 className="font-heading italic text-3xl sm:text-4xl text-ink">
          {config.countdown.heading[language]}
        </h2>
        {config.countdown.subheading?.[language] && (
          <p className="mt-2 font-body text-[11px] uppercase tracking-[0.22em] text-gold-deep">
            {config.countdown.subheading[language]}
          </p>
        )}
        <FloralDivider className="mt-4" tone="sage" />

        {time.done ? (
          <p className="mx-auto mt-8 max-w-lg font-heading italic text-xl sm:text-2xl text-ink leading-relaxed">
            {config.countdown.completedMessage[language]}
          </p>
        ) : (
          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="border border-gold/80 bg-ivory px-4 py-6 rounded-t-[44px] rounded-b-md heirloom-card-depth ring-1 ring-gold/30 ring-offset-2 ring-offset-ivory/60"
              >
                <div className="font-display text-3xl sm:text-4xl md:text-5xl text-ink tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div className="mt-2 font-body text-[11px] uppercase tracking-[0.2em] text-gold-deep">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
