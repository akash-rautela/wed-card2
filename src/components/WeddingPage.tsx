import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { Language, WeddingConfig } from '../config/types';
import { getPersonalGuestName } from '../utils/sanitize';
import { InvitationAudioController } from '../utils/audio';
import { initScrollReveals } from '../utils/scrollReveal';
import { EntranceSequence } from './entrance/EntranceSequence';
import { FloatingControls } from './ui/FloatingControls';
import { HeroInvitation } from './sections/HeroInvitation';
import { ScratchDateSection } from './sections/ScratchDateSection';
import { CoupleSection } from './sections/CoupleSection';
import { EventsSection } from './sections/EventsSection';
import { VenueSection } from './sections/VenueSection';
import { GallerySection } from './sections/GallerySection';
import { CountdownSection } from './sections/CountdownSection';
import { RsvpSection } from './sections/RsvpSection';
import { ClosingSection } from './sections/ClosingSection';

interface WeddingPageProps {
  config: WeddingConfig;
}

export const WeddingPage: React.FC<WeddingPageProps> = ({ config }) => {
  const [language, setLanguage] = useState<Language>('en');
  const [entranceKey, setEntranceKey] = useState(0);
  const [entranceDone, setEntranceDone] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const pageRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<InvitationAudioController | null>(null);

  const guestName = useMemo(() => {
    if (typeof window === 'undefined') return null;
    return getPersonalGuestName(window.location.search);
  }, []);

  // Apply per-wedding theme tokens dynamically as CSS custom properties (hex + RGB triplets for Tailwind opacity utilities)
  useEffect(() => {
    const hexToRgb = (hex: string): string => {
      const clean = hex.replace('#', '');
      const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
      const n = Number.parseInt(full, 16);
      if (Number.isNaN(n)) return '250 247 240';
      return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`;
    };
    const root = document.documentElement;
    const t = config.theme;
    const pairs: Array<[string, string]> = [
      ['sage', t.sage],
      ['sage-dark', t.sageDark],
      ['sage-deep', t.sageDeep],
      ['blush', t.blush],
      ['soft-pink', t.softPink],
      ['ivory', t.ivory],
      ['gold', t.gold],
      ['gold-light', t.goldLight],
      ['gold-deep', t.goldDeep],
      ['text', t.text],
      ['text-muted', t.textMuted],
    ];
    for (const [name, value] of pairs) {
      root.style.setProperty(`--color-${name}`, value);
      root.style.setProperty(`--color-${name}-rgb`, hexToRgb(value));
    }
  }, [config.theme]);

  // Keep <html lang="..."> synced for accessibility & Hindi font metrics
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  // Initialize audio controller lazily and dispose cleanly on unmount
  useEffect(() => {
    if (!config.music.enabled) return;
    const controller = new InvitationAudioController({
      src: config.music.src,
      volume: config.music.volume,
    });
    audioRef.current = controller;
    return () => {
      controller.dispose();
      audioRef.current = null;
    };
  }, [config.music.enabled, config.music.src, config.music.volume]);

  // Subtle once-only scroll reveals (initialized once entrance releases viewport)
  useEffect(() => {
    if (!entranceDone || !pageRef.current) return;
    return initScrollReveals(pageRef.current);
  }, [entranceDone]);

  const handleStartMusic = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current.start().then((ok) => {
      setIsMusicPlaying(ok);
    });
  }, []);

  const handleToggleMusic = useCallback(() => {
    if (!audioRef.current) return;
    audioRef.current.toggle().then((playing) => {
      setIsMusicPlaying(playing);
    });
  }, []);

  // Switch EN / HI while explicitly preserving reading position
  const handleToggleLanguage = useCallback((next: Language) => {
    if (next === language) return;
    const savedY = window.scrollY;
    setLanguage(next);
    window.requestAnimationFrame(() => {
      window.scrollTo({ top: savedY, behavior: 'auto' });
    });
  }, [language]);

  const handleEntranceComplete = useCallback(() => {
    setEntranceDone(true);
  }, []);

  const handleReplayEntrance = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setEntranceDone(false);
    setEntranceKey((k) => k + 1);
  }, []);

  return (
    <div ref={pageRef} className="relative min-h-screen bg-ivory text-ink">
      {/* Permanent Full-Viewport Courtyard & Curtain Hero + Door Entrance (restarts on every refresh) */}
      <EntranceSequence
        key={entranceKey}
        config={config}
        language={language}
        guestName={guestName}
        onStartMusic={handleStartMusic}
        onComplete={handleEntranceComplete}
      />

      {/* Main Continuous Wedding Invitation */}
      <main aria-hidden={!entranceDone}>
        <HeroInvitation config={config} language={language} guestName={guestName} />
        <ScratchDateSection config={config} language={language} />
        <CoupleSection config={config} language={language} />
        <EventsSection config={config} language={language} />
        <VenueSection config={config} language={language} />
        <GallerySection config={config} language={language} />
        <CountdownSection config={config} language={language} />
        <RsvpSection config={config} language={language} defaultGuestName={guestName} />
        <ClosingSection
          config={config}
          language={language}
          onReplayEntrance={handleReplayEntrance}
        />
      </main>

      {/* Non-intrusive language & music controls visible once entrance finishes */}
      {entranceDone && (
        <FloatingControls
          config={config}
          language={language}
          isMusicPlaying={isMusicPlaying}
          onToggleLanguage={handleToggleLanguage}
          onToggleMusic={handleToggleMusic}
        />
      )}
    </div>
  );
};
