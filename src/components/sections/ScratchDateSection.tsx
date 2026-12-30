import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { Language, WeddingConfig } from '../../config/types';
import { FloralDivider, ScallopedArchFrame } from '../ScallopedArchFrame';

interface ScratchDateSectionProps {
  config: WeddingConfig;
  language: Language;
}

const HEART_VIEWBOX = { w: 320, h: 290 };
// Symmetrical sculpted heart path in 320 x 290 coordinates
const HEART_PATH =
  'M 160 272 C 148 260, 26 184, 18 102 C 12 42, 62 12, 112 22 C 136 26, 152 44, 160 62 C 168 44, 184 26, 208 22 C 258 12, 308 42, 302 102 C 294 184, 172 260, 160 272 Z';
const HEART_OUTER_BORDER =
  'M 160 282 C 146 268, 16 188, 8 102 C 2 34, 58 2, 114 12 C 138 17, 154 34, 160 50 C 166 34, 182 17, 206 12 C 262 2, 318 34, 312 102 C 304 188, 174 268, 160 282 Z';

const SPARKLE_POSITIONS = [
  { top: '20%', left: '24%', delay: '0s' },
  { top: '18%', left: '72%', delay: '0.18s' },
  { top: '42%', left: '14%', delay: '0.32s' },
  { top: '40%', left: '82%', delay: '0.12s' },
  { top: '66%', left: '34%', delay: '0.26s' },
  { top: '64%', left: '66%', delay: '0.08s' },
];

export const ScratchDateSection: React.FC<ScratchDateSectionProps> = ({ config, language }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const moveCounterRef = useRef(0);
  const [revealed, setRevealed] = useState(false);

  const heading = language === 'hi' ? 'तिथि जानने हेतु खुरचें' : 'Scratch to Reveal';
  const subheading =
    language === 'hi'
      ? 'शुभ विवाह की तिथि देखने के लिए हृदय पर धीरे से स्पर्श करें'
      : 'Gently scratch the golden heart to unveil our wedding date';
  const foilPrompt = language === 'hi' ? 'यहाँ खुरचें' : 'Scratch Here';
  const revealBtnLabel = language === 'hi' ? 'तिथि सीधे देखें' : 'Reveal Date';

  const weddingDateObj = new Date(config.date.weddingIso);
  const dayNumber = Number.isNaN(weddingDateObj.getTime()) ? '14' : String(weddingDateObj.getDate());
  const monthYearLabel = Number.isNaN(weddingDateObj.getTime())
    ? config.date.fullDateLabel[language]
    : language === 'hi'
      ? config.date.fullDateLabel.hi.replace(/^\d+\s*/, '')
      : weddingDateObj.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: config.date.timezone });

  // Paint brushed champagne-gold & blush metallic foil onto canvas
  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { w, h } = HEART_VIEWBOX;
    canvas.width = w;
    canvas.height = h;

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, w, h);

    // Metallic champagne-gold diagonal sheen gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#B9945A');
    grad.addColorStop(0.24, '#EAD7B4');
    grad.addColorStop(0.46, '#C9AA79');
    grad.addColorStop(0.68, '#F4E5CA');
    grad.addColorStop(0.86, '#BD9A61');
    grad.addColorStop(1, '#9E7B42');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle brushed foil micro-grain & rose-gold luster streaks
    for (let i = 0; i < 420; i += 1) {
      const rx = Math.random() * w;
      const ry = Math.random() * h;
      const len = 8 + Math.random() * 24;
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(255, 250, 238, 0.22)' : 'rgba(130, 96, 46, 0.14)';
      ctx.lineWidth = 0.8 + Math.random() * 0.8;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + len, ry + len * 0.35);
      ctx.stroke();
    }

    // Subtle delicate dotted jali foil sparkles
    ctx.fillStyle = 'rgba(255, 252, 244, 0.42)';
    for (let y = 24; y < h; y += 26) {
      for (let x = 24; x < w; x += 26) {
        ctx.beginPath();
        ctx.arc(x + ((y / 26) % 2) * 12, y, 1.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Engraved prompt text centered inside the heart foil
    ctx.fillStyle = 'rgba(64, 52, 42, 0.78)';
    ctx.font = language === 'hi' ? '500 20px "Noto Serif Devanagari", Georgia, serif' : 'italic 600 23px "Cormorant Garamond", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(foilPrompt, w / 2, h / 2 - 12);

    ctx.fillStyle = 'rgba(92, 70, 36, 0.65)';
    ctx.font = '400 13px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('✦  ✦  ✦', w / 2, h / 2 + 18);
  }, [foilPrompt, language]);

  useEffect(() => {
    if (!revealed) {
      paintFoil();
    }
  }, [paintFoil, revealed]);

  const checkRevealProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    // Sample a central bounding area inside the heart for fast, accurate Android performance
    const sx = 64;
    const sy = 44;
    const sw = 192;
    const sh = 176;
    const pixels = ctx.getImageData(sx, sy, sw, sh).data;
    let cleared = 0;
    let total = 0;
    for (let i = 3; i < pixels.length; i += 16) {
      total += 1;
      if (pixels[i] < 40) cleared += 1;
    }
    if (total > 0 && cleared / total >= 0.4) {
      setRevealed(true);
    }
  }, [revealed]);

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const scratchTo = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 40;

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    } else {
      ctx.moveTo(x - 0.5, y);
    }
    ctx.lineTo(x, y);
    ctx.stroke();

    lastPointRef.current = { x, y };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    isDrawingRef.current = true;
    const pt = getLocalPoint(e);
    lastPointRef.current = pt;
    scratchTo(pt.x, pt.y);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealed) return;
    const pt = getLocalPoint(e);
    scratchTo(pt.x, pt.y);
    moveCounterRef.current += 1;
    if (moveCounterRef.current % 6 === 0) {
      checkRevealProgress();
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkRevealProgress();
  };

  return (
    <section id="save-the-date" className="px-4 py-14 sm:px-8 sm:py-20 jali-surface">
      <div className="mx-auto max-w-xl" data-reveal>
        <ScallopedArchFrame
          variant="wide"
          background="ivory"
          innerClassName="px-6 py-9 sm:px-10 sm:py-12 text-center"
        >
          <p className="inline-flex items-center gap-1.5 font-body text-[11px] uppercase tracking-[0.24em] text-gold-deep">
            <Sparkles className="h-3.5 w-3.5" />
            <span>{language === 'hi' ? 'तिथि सुरक्षित रखें' : 'Save The Date'}</span>
          </p>
          <h2 className="mt-2 font-heading italic text-3xl sm:text-4xl text-ink leading-tight">
            {heading}
          </h2>
          <p className="mt-2 font-body text-xs sm:text-sm text-ink-muted max-w-xs mx-auto">
            {subheading}
          </p>
          <FloralDivider className="my-5" />

          {/* Ornate Heart Scratch Container */}
          <div className="relative mx-auto w-[280px] sm:w-[320px] aspect-[320/290] select-none">
            {/* Hidden SVG clipPath defining exact sculpted heart geometry */}
            <svg width="0" height="0" className="absolute" aria-hidden="true">
              <defs>
                <clipPath id="weddingHeartClip" clipPathUnits="objectBoundingBox">
                  <path d="M 0.5 0.938 C 0.462 0.896, 0.081 0.634, 0.056 0.352 C 0.037 0.145, 0.194 0.041, 0.35 0.076 C 0.425 0.09, 0.475 0.152, 0.5 0.214 C 0.525 0.152, 0.575 0.09, 0.65 0.076 C 0.806 0.041, 0.962 0.145, 0.944 0.352 C 0.919 0.634, 0.537 0.896, 0.5 0.938 Z" />
                </clipPath>
              </defs>
            </svg>

            {/* Outer ornate sculpted antique-gold heart frame shadow & pearl border */}
            <svg
              viewBox={`0 0 ${HEART_VIEWBOX.w} ${HEART_VIEWBOX.h}`}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_14px_26px_rgba(64,54,46,0.22)]"
              fill="none"
            >
              <defs>
                <linearGradient id="heartBrassFrame" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#F4E5C7" />
                  <stop offset="35%" stopColor="#C9AA79" />
                  <stop offset="70%" stopColor="#8E6C37" />
                  <stop offset="100%" stopColor="#E4CCA0" />
                </linearGradient>
              </defs>
              {/* Soft outer ivory halo cushion */}
              <path d={HEART_OUTER_BORDER} fill="#F9F3EA" stroke="url(#heartBrassFrame)" strokeWidth="4.5" />
              {/* Delicate pearl dashed bead trim */}
              <path
                d={HEART_PATH}
                stroke="#C9AA79"
                strokeWidth="2.2"
                strokeDasharray="2 7"
                strokeLinecap="round"
              />
            </svg>

            {/* Clipped Heart Interior: Revealed Wedding Date + Gold Scratch Foil Canvas */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: 'url(#weddingHeartClip)' }}
            >
              {/* Beneath foil: luminous blush-ivory revealed date */}
              <div
                className="flex h-full w-full flex-col items-center justify-center px-6 pb-4 text-center"
                style={{
                  background:
                    'radial-gradient(circle at 50% 42%, #FFFDF9 0%, #F7E8EC 68%, #ECD2DA 100%)',
                }}
              >
                <p className="font-body text-[10px] sm:text-[11px] uppercase tracking-[0.26em] text-gold-deep">
                  {config.date.dayLabel[language]}
                </p>
                <p className="mt-0.5 font-display text-6xl sm:text-7xl leading-none text-ink tracking-tight">
                  {dayNumber}
                </p>
                <p className="mt-1 font-heading text-xl sm:text-2xl text-ink font-medium">
                  {monthYearLabel}
                </p>
                <span className="my-2 h-px w-12 bg-gold/75" aria-hidden="true" />
                <p className="font-heading italic text-xs sm:text-sm text-ink-muted">
                  {config.date.ceremonyLabel[language]}
                </p>

                {/* Gentle golden sparkles once revealed */}
                {revealed && (
                  <div className="pointer-events-none absolute inset-0" aria-hidden="true">
                    {SPARKLE_POSITIONS.map((s, idx) => (
                      <span
                        key={idx}
                        style={{ top: s.top, left: s.left, animationDelay: s.delay }}
                        className="absolute text-gold-deep text-xs animate-pulse"
                      >
                        ✦
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Scratchable champagne-gold metallic foil layer */}
              <canvas
                ref={canvasRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
                aria-label={foilPrompt}
                style={{ touchAction: 'none' }}
                className={`absolute inset-0 h-full w-full cursor-pointer transition-opacity duration-700 ${
                  revealed ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              />
            </div>
          </div>

          {/* Accessible fallback button for keyboard / quick reveal */}
          <div className="mt-5">
            {!revealed ? (
              <button
                type="button"
                onClick={() => setRevealed(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-gold/75 bg-soft-pink/75 px-5 py-1.5 font-body text-[11px] uppercase tracking-[0.18em] text-ink hover:bg-soft-pink transition-colors shadow-sm"
              >
                <Sparkles className="h-3 w-3 text-gold-deep" />
                <span>{revealBtnLabel}</span>
              </button>
            ) : (
              <p className="font-heading italic text-sm sm:text-base text-ink-muted">
                {config.venue.name}, {config.venue.city.split(',')[0]}
              </p>
            )}
          </div>
        </ScallopedArchFrame>
      </div>
    </section>
  );
};
