import React from 'react';
import { Music2, VolumeX } from 'lucide-react';
import type { Language, WeddingConfig } from '../../config/types';

interface FloatingControlsProps {
  config: WeddingConfig;
  language: Language;
  isMusicPlaying: boolean;
  onToggleLanguage: (next: Language) => void;
  onToggleMusic: () => void;
}

/**
 * Subtle, non-intrusive floating controls inspired by the circular bottom-right
 * music medallion in the reference images, plus an accessible EN / हिं toggle
 * that preserves scroll reading position.
 */
export const FloatingControls: React.FC<FloatingControlsProps> = ({
  config,
  language,
  isMusicPlaying,
  onToggleLanguage,
  onToggleMusic,
}) => {
  return (
    <>
      {/* Top-right compact EN / HI language pill */}
      <div
        className="fixed right-3 sm:right-5 z-40"
        style={{ top: 'max(0.85rem, env(safe-area-inset-top))' }}
      >
        <div
          role="group"
          aria-label="Language"
          className="inline-flex items-center rounded-full border border-gold/55 bg-ivory/95 p-0.5 shadow-sm"
        >
          <button
            type="button"
            onClick={() => onToggleLanguage('en')}
            aria-pressed={language === 'en'}
            className={`rounded-full px-3 py-1 font-body text-[11px] font-medium tracking-[0.12em] transition-colors ${
              language === 'en' ? 'bg-sage/85 text-ink' : 'text-ink-muted hover:text-ink'
            }`}
          >
            {config.ui.languageToggleEn}
          </button>
          <button
            type="button"
            onClick={() => onToggleLanguage('hi')}
            aria-pressed={language === 'hi'}
            className={`rounded-full px-3 py-1 font-hindi text-[11px] font-medium transition-colors ${
              language === 'hi' ? 'bg-sage/85 text-ink' : 'text-ink-muted hover:text-ink'
            }`}
          >
            {config.ui.languageToggleHi}
          </button>
        </div>
      </div>

      {/* Bottom-right floating music medallion button */}
      {config.music.enabled && (
        <button
          type="button"
          onClick={onToggleMusic}
          aria-label={
            isMusicPlaying ? config.ui.musicMuteLabel[language] : config.ui.musicPlayLabel[language]
          }
          aria-pressed={isMusicPlaying}
          style={{
            bottom: 'max(1.1rem, env(safe-area-inset-bottom))',
            right: 'max(1rem, env(safe-area-inset-right))',
          }}
          className={`fixed z-40 flex h-11 w-11 items-center justify-center rounded-full border transition-all shadow-sm ${
            isMusicPlaying
              ? 'border-gold bg-soft-pink/95 text-ink'
              : 'border-gold/55 bg-ivory/95 text-ink-muted'
          }`}
        >
          {isMusicPlaying ? (
            <Music2 className="h-4 w-4 text-gold-deep" strokeWidth={1.8} />
          ) : (
            <VolumeX className="h-4 w-4" strokeWidth={1.8} />
          )}
        </button>
      )}
    </>
  );
};
