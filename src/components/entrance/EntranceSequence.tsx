import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import type { Language, WeddingConfig } from '../../config/types';
import { preloadEntranceAssets } from '../../utils/preload';
import { prefersReducedMotion } from '../../utils/scrollReveal';
import { DoorArtwork } from './DoorArtwork';
import { PlaqueHalf } from './PlaqueArtwork';
import { CourtyardBackdrop } from './CourtyardBackdrop';

interface EntranceSequenceProps {
  config: WeddingConfig;
  language: Language;
  guestName: string | null;
  onStartMusic: () => void;
  onComplete: () => void;
}

type Phase = 'loading' | 'closed' | 'animating' | 'revealed';

interface KnotCurtainState {
  clip: string;
  imgWidth: number;
  cord: string;
  waistX: number;
  waistY: number;
  pinchOpacity: number;
  edgePath: string;
}

/**
 * Exact command-matched SVG morph states for ONE SINGLE silk curtain half (256 × 628).
 * The right half mirrors cleanly via CSS `scaleX(-1)`.
 *
 * The exact same `<image>` silk pixels stay visible from closed → mid-knot → open!
 * NO second curtain image fades in, NO off-screen sliding — the fabric literally
 * compresses its pleats and cinches around the braided tie-back cord & tassel knot!
 */
const KNOT_CURTAIN_STATES: Record<'closed' | 'midKnot' | 'open', KnotCurtainState> = {
  // Full closed straight ivory-champagne silk curtain covering 100% of each half (zero garden visible)
  closed: {
    clip: 'M 0 0 L 256 0 L 256 46 C 256 120 256 190 256 254 C 256 330 256 408 256 480 C 256 534 256 588 256 628 L 0 628 Z',
    edgePath: 'M 255 46 C 255 120 255 190 255 254 C 255 330 255 408 255 480 C 255 534 255 588 255 628',
    imgWidth: 256,
    cord: 'M -8 214 C 54 236 154 260 256 254',
    waistX: 256,
    waistY: 254,
    pinchOpacity: 0,
  },
  // Mid-pull: braided cord pulls the waist tightly inward FIRST, exposing the central fountain & blush wall
  midKnot: {
    clip: 'M 0 0 L 198 0 L 192 46 C 180 112 146 184 104 254 C 122 326 120 402 108 468 C 96 520 74 568 48 614 L 0 618 Z',
    edgePath: 'M 192 46 C 180 112 146 184 104 254 C 122 326 120 402 108 468 C 96 520 74 568 48 614',
    imgWidth: 198,
    cord: 'M -4 210 C 30 230 68 252 104 254',
    waistX: 104,
    waistY: 254,
    pinchOpacity: 0.48,
  },
  // Open resting knot — exact silhouette framing cypress trees, rose urns, balustrade & fountain
  open: {
    clip: 'M 0 0 L 140 0 L 140 46 C 130 114 96 190 48 254 C 58 318 56 382 48 428 C 40 472 24 510 0 542 L 0 542 Z',
    edgePath: 'M 140 46 C 130 114 96 190 48 254 C 58 318 56 382 48 428 C 40 472 24 510 0 542',
    imgWidth: 146,
    cord: 'M -2 212 C 16 228 34 246 48 254',
    waistX: 48,
    waistY: 254,
    pinchOpacity: 0.72,
  },
};

interface CurtainHalfHandles {
  clipPath: SVGPathElement | null;
  image: SVGImageElement | null;
  edgeHighlight: SVGPathElement | null;
  edgeShadow: SVGPathElement | null;
  pinchShade: SVGRectElement | null;
  cordWrap: SVGGElement | null;
  cordBase: SVGPathElement | null;
  cordBraid: SVGPathElement | null;
  tassel: SVGGElement | null;
}

const SingleKnotCurtainHalf: React.FC<{
  side: 'left' | 'right';
  src: string;
  initialState: 'closed' | 'open';
  registerHandles: (h: CurtainHalfHandles) => void;
}> = ({ side, src, initialState, registerHandles }) => {
  const isRight = side === 'right';
  const hRef = useRef<CurtainHalfHandles>({
    clipPath: null,
    image: null,
    edgeHighlight: null,
    edgeShadow: null,
    pinchShade: null,
    cordWrap: null,
    cordBase: null,
    cordBraid: null,
    tassel: null,
  });

  useEffect(() => {
    registerHandles(hRef.current);
  }, [registerHandles]);

  const g = KNOT_CURTAIN_STATES[initialState];

  return (
    <svg
      viewBox="0 0 256 628"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none absolute inset-y-0 z-[12] h-full w-[50.3%] select-none ${
        isRight ? 'right-0' : 'left-0'
      }`}
      style={{
        transform: isRight ? 'scaleX(-1)' : undefined,
        filter: isRight
          ? 'drop-shadow(-6px 4px 14px rgba(104, 78, 70, 0.18))'
          : 'drop-shadow(6px 4px 14px rgba(104, 78, 70, 0.18))',
      }}
    >
      <defs>
        <clipPath id={`knotClip-${side}`}>
          <path ref={(el) => { hRef.current.clipPath = el; }} d={g.clip} />
        </clipPath>

        {/* Natural gathered cloth pinch shadow radiating softly around the waist knot (y = 254) */}
        <radialGradient id={`pinchGrad-${side}`} cx="18%" cy="40.5%" r="36%">
          <stop offset="0%" stopColor="rgba(128, 92, 78, 0.56)" />
          <stop offset="42%" stopColor="rgba(148, 110, 96, 0.22)" />
          <stop offset="100%" stopColor="rgba(148, 110, 96, 0)" />
        </radialGradient>

        {/* Warm creamy champagne braided cord & tassel gradients */}
        <linearGradient id={`knotCord-${side}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF8F0" />
          <stop offset="46%" stopColor="#E6CFC0" />
          <stop offset="100%" stopColor="#B99680" />
        </linearGradient>

        <linearGradient id={`knotTassel-${side}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#CFAF9B" />
          <stop offset="36%" stopColor="#FFF6EE" />
          <stop offset="72%" stopColor="#E5CDBB" />
          <stop offset="100%" stopColor="#B99680" />
        </linearGradient>
      </defs>

      {/* ONE real photographic silk curtain — compresses pleats inside its clipPath as it knots open! */}
      <g clipPath={`url(#knotClip-${side})`}>
        {/* Shift image upward so its baked top valance stays hidden behind the real fixed top valance */}
        <image
          ref={(el) => { hRef.current.image = el; }}
          href={src}
          x="0"
          y="-78"
          width={g.imgWidth}
          height="706"
          preserveAspectRatio="none"
        />

        {/* Pinch shading that deepens organically right around the knot as the cord tightens */}
        <rect
          ref={(el) => { hRef.current.pinchShade = el; }}
          x="0"
          y="0"
          width="256"
          height="628"
          fill={`url(#pinchGrad-${side})`}
          opacity={g.pinchOpacity}
        />

        {/* Soft ivory sunlit ridge hugging the curved inner silk edge */}
        <path
          ref={(el) => { hRef.current.edgeShadow = el; }}
          d={g.edgePath}
          stroke="rgba(148, 110, 96, 0.22)"
          strokeWidth="3.2"
          fill="none"
        />
        <path
          ref={(el) => { hRef.current.edgeHighlight = el; }}
          d={g.edgePath}
          stroke="rgba(255, 250, 245, 0.72)"
          strokeWidth="1.4"
          fill="none"
        />
      </g>

      {/* Braided tie-back cord & plump hanging tassel — visibly wraps & ties the silk curtain! */}
      <g
        ref={(el) => { hRef.current.cordWrap = el; }}
        style={{ opacity: initialState === 'open' ? 1 : 0 }}
      >
        <path
          ref={(el) => { hRef.current.cordBase = el; }}
          d={g.cord}
          stroke={`url(#knotCord-${side})`}
          strokeWidth="9"
          strokeLinecap="round"
          fill="none"
          style={{ filter: 'drop-shadow(1px 3px 4px rgba(102, 76, 64, 0.26))' }}
        />
        <path
          ref={(el) => { hRef.current.cordBraid = el; }}
          d={g.cord}
          stroke="rgba(176, 142, 120, 0.42)"
          strokeWidth="2.6"
          strokeDasharray="6 3.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Hanging braided drop + knot bead + plump rounded silk bell tassel */}
        <g
          ref={(el) => { hRef.current.tassel = el; }}
          transform={`translate(${g.waistX} ${g.waistY})`}
          style={{ filter: 'drop-shadow(1px 4px 6px rgba(96, 70, 58, 0.26))' }}
        >
          {/* Knot collar hugging waist */}
          <circle cx="0" cy="0" r="6" fill={`url(#knotCord-${side})`} stroke="#B89580" strokeWidth="0.8" />
          {/* Hang cord */}
          <line x1="0" y1="4" x2="0" y2="38" stroke="#DEC5B4" strokeWidth="4.2" strokeLinecap="round" />
          <line x1="0" y1="4" x2="0" y2="38" stroke="#B99680" strokeWidth="1" strokeDasharray="2.5 3.5" />
          {/* Tassel crown bead */}
          <circle cx="0" cy="40" r="7" fill={`url(#knotTassel-${side})`} stroke="#BF9E88" strokeWidth="0.8" />
          {/* Neck collar */}
          <ellipse cx="0" cy="48" rx="9" ry="4.5" fill="#DFC3B0" stroke="#B5927C" strokeWidth="0.8" />
          {/* Plump rounded silk tassel skirt */}
          <path
            d="M -8 50 C -11 66 -15 84 -16 97 C -8 102 8 102 16 97 C 15 84 11 66 8 50 Z"
            fill={`url(#knotTassel-${side})`}
            stroke="#C2A28C"
            strokeWidth="0.7"
          />
          <line x1="-8" y1="53" x2="-11" y2="97" stroke="#FFF9F3" strokeWidth="0.9" opacity="0.55" />
          <line x1="-3" y1="53" x2="-4" y2="99" stroke="#B8957E" strokeWidth="0.85" opacity="0.45" />
          <line x1="3" y1="53" x2="4" y2="99" stroke="#FFF9F3" strokeWidth="0.9" opacity="0.55" />
          <line x1="8" y1="53" x2="11" y2="97" stroke="#B8957E" strokeWidth="0.8" opacity="0.42" />
        </g>
      </g>
    </svg>
  );
};

/**
 * Exact 5-Scene Cinematic Wedding Invitation Opening:
 *  1. Closed pale sage-green embossed double doors + blush "TAP TO OPEN" plaque
 *  2. 3D doors swing open revealing FULL closed ivory-champagne silk curtains
 *  3. Those EXACT SAME curtains physically compress & gather into braided cord knots
 *     (ZERO second curtain image, ZERO crossfade swap, ZERO sliding off-screen!)
 *  4. Complete curtain-free blush palace garden & fountain stands framed inside those knotted curtains
 *  5. Cursive names ("Vihaan & Aanya") write in left-to-right like ink calligraphy + "ARE GETTING MARRIED"
 */
export const EntranceSequence: React.FC<EntranceSequenceProps> = ({
  config,
  language,
  guestName,
  onStartMusic,
  onComplete,
}) => {
  const assets = config.entranceAssets;
  const ratio = assets?.stageAspectRatio ?? 509 / 628;
  const hasCurtainPair = Boolean(assets?.backdrop && assets?.leftCurtain && assets?.rightCurtain && assets?.valance);

  const [phase, setPhase] = useState<Phase>(() => {
    if (typeof window === 'undefined') return 'loading';
    if (prefersReducedMotion()) return 'revealed';
    return 'loading';
  });

  const stageRef = useRef<HTMLElement | null>(null);
  const leftDoorRef = useRef<HTMLDivElement | null>(null);
  const rightDoorRef = useRef<HTMLDivElement | null>(null);
  const leftDoorShadowRef = useRef<HTMLDivElement | null>(null);
  const rightDoorShadowRef = useRef<HTMLDivElement | null>(null);
  const centerGlowRef = useRef<HTMLDivElement | null>(null);

  const leftCurtainRef = useRef<CurtainHalfHandles | null>(null);
  const rightCurtainRef = useRef<CurtainHalfHandles | null>(null);

  const plaquePulseRef = useRef<HTMLSpanElement | null>(null);
  const gardenRef = useRef<HTMLDivElement | null>(null);
  const revealLinesRef = useRef<HTMLDivElement | null>(null);
  const scrollCueRef = useRef<HTMLButtonElement | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const hasCompletedRef = useRef(false);

  const registerLeft = useCallback((h: CurtainHalfHandles) => {
    leftCurtainRef.current = h;
  }, []);
  const registerRight = useCallback((h: CurtainHalfHandles) => {
    rightCurtainRef.current = h;
  }, []);

  const firstPerson = config.couple.displayOrder === 'groom-first' ? config.couple.groom : config.couple.bride;
  const secondPerson = config.couple.displayOrder === 'groom-first' ? config.couple.bride : config.couple.groom;
  const taglineText = language === 'hi' ? 'विवाह बंधन में बंधने जा रहे हैं' : 'Are Getting Married';

  const releaseScrollLock = useCallback(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    document.body.style.touchAction = '';
  }, []);

  const applyKnotImmediate = useCallback((key: 'closed' | 'open') => {
    const t = KNOT_CURTAIN_STATES[key];
    [leftCurtainRef.current, rightCurtainRef.current].forEach((h) => {
      if (!h) return;
      h.clipPath?.setAttribute('d', t.clip);
      h.edgeHighlight?.setAttribute('d', t.edgePath);
      h.edgeShadow?.setAttribute('d', t.edgePath);
      h.image?.setAttribute('width', String(t.imgWidth));
      h.pinchShade?.setAttribute('opacity', String(t.pinchOpacity));
      h.cordBase?.setAttribute('d', t.cord);
      h.cordBraid?.setAttribute('d', t.cord);
      h.tassel?.setAttribute('transform', `translate(${t.waistX} ${t.waistY})`);
      if (h.cordWrap) h.cordWrap.style.opacity = key === 'open' ? '1' : '0';
    });
  }, []);

  const showFinalRestingState = useCallback(() => {
    applyKnotImmediate('open');
    if (gardenRef.current) gsap.set(gardenRef.current, { scale: 1 });
    if (revealLinesRef.current) {
      gsap.set(revealLinesRef.current.querySelectorAll<HTMLElement>('[data-fade-item]'), { opacity: 1, y: 0 });
      gsap.set(revealLinesRef.current.querySelectorAll<HTMLElement>('[data-write-item]'), {
        opacity: 1,
        clipPath: 'inset(0% 0% 0% 0%)',
      });
    }
    if (scrollCueRef.current) gsap.set(scrollCueRef.current, { opacity: 1, y: 0 });
  }, [applyKnotImmediate]);

  const completeAndUnlock = useCallback(() => {
    if (hasCompletedRef.current) return;
    hasCompletedRef.current = true;
    showFinalRestingState();
    releaseScrollLock();
    setPhase('revealed');
    onComplete();
  }, [onComplete, releaseScrollLock, showFinalRestingState]);

  useEffect(() => {
    if (phase === 'revealed' && !hasCompletedRef.current) {
      completeAndUnlock();
    }
  }, [completeAndUnlock, phase]);

  useEffect(() => {
    if (phase === 'revealed') return;
    if (revealLinesRef.current) {
      gsap.set(revealLinesRef.current.querySelectorAll<HTMLElement>('[data-fade-item]'), { opacity: 0, y: 12 });
      gsap.set(revealLinesRef.current.querySelectorAll<HTMLElement>('[data-write-item]'), {
        opacity: 1,
        clipPath: 'inset(0% 100% 0% 0%)',
      });
    }
    if (scrollCueRef.current) gsap.set(scrollCueRef.current, { opacity: 0, y: 8 });
    if (gardenRef.current) gsap.set(gardenRef.current, { scale: 1.02 });
  }, [phase]);

  // Always restart cleanly at closed doors on page refresh
  useEffect(() => {
    if (typeof window !== 'undefined') {
      if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
      window.scrollTo(0, 0);
    }
  }, []);

  // Preload entrance assets & fonts before enabling tap
  useEffect(() => {
    if (phase !== 'loading') return;
    let active = true;
    preloadEntranceAssets(
      [
        assets?.leftDoor,
        assets?.rightDoor,
        assets?.plaque,
        assets?.leftCurtain,
        assets?.rightCurtain,
        assets?.valance,
        assets?.backdrop,
      ],
      3200
    ).then(() => {
      if (active) setPhase('closed');
    });
    return () => {
      active = false;
    };
  }, [assets, phase]);

  // Lock page scrolling strictly during entrance
  useEffect(() => {
    if (phase === 'loading' || phase === 'closed' || phase === 'animating') {
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none';
    } else {
      releaseScrollLock();
    }
    return () => {
      releaseScrollLock();
    };
  }, [phase, releaseScrollLock]);

  useEffect(() => {
    return () => {
      timelineRef.current?.kill();
      releaseScrollLock();
    };
  }, [releaseScrollLock]);

  const handleSkip = useCallback(() => {
    timelineRef.current?.kill();
    completeAndUnlock();
  }, [completeAndUnlock]);

  const handleScrollDown = () => {
    const target = document.getElementById('invitation');
    if (target) target.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  /** Schedule one continuous morph step for a single silk curtain half */
  const scheduleKnotStep = (
    tl: gsap.core.Timeline,
    h: CurtainHalfHandles | null,
    target: KnotCurtainState,
    at: number,
    dur: number,
    ease: string
  ) => {
    if (!h) return;
    if (h.clipPath) tl.to(h.clipPath, { attr: { d: target.clip }, duration: dur, ease }, at);
    if (h.edgeShadow) tl.to(h.edgeShadow, { attr: { d: target.edgePath }, duration: dur, ease }, at);
    if (h.edgeHighlight) tl.to(h.edgeHighlight, { attr: { d: target.edgePath }, duration: dur, ease }, at);
    if (h.image) tl.to(h.image, { attr: { width: target.imgWidth }, duration: dur, ease }, at);
    if (h.pinchShade) tl.to(h.pinchShade, { attr: { opacity: target.pinchOpacity }, duration: dur, ease }, at);
    if (h.cordBase) tl.to(h.cordBase, { attr: { d: target.cord }, duration: dur, ease }, at);
    if (h.cordBraid) tl.to(h.cordBraid, { attr: { d: target.cord }, duration: dur, ease }, at);
    if (h.tassel) {
      tl.to(h.tassel, { attr: { transform: `translate(${target.waistX} ${target.waistY})` }, duration: dur, ease }, at);
    }
  };

  const triggerEntrance = useCallback(
    (withMusic: boolean) => {
      if (phase !== 'closed') return;
      if (withMusic && config.music.enabled) onStartMusic();
      if (prefersReducedMotion()) {
        completeAndUnlock();
        return;
      }

      setPhase('animating');

      try {
        const tl = gsap.timeline({
          onComplete: () => {
            completeAndUnlock();
          },
        });
        timelineRef.current = tl;

        if (plaquePulseRef.current) plaquePulseRef.current.classList.remove('plaque-pulse');

        // === SCENE 1 → SCENE 2: 3D sage double doors swing outward (0.00 → 2.05 s) ===
        if (centerGlowRef.current) {
          tl.to(centerGlowRef.current, { opacity: 0.9, scaleX: 2.3, duration: 0.5, ease: 'power2.out' }, 0).to(
            centerGlowRef.current,
            { opacity: 0, duration: 0.6, ease: 'power1.out' },
            0.5
          );
        }
        if (leftDoorRef.current && rightDoorRef.current) {
          tl.to(leftDoorRef.current, { rotationY: -102, duration: 2.0, ease: 'power2.inOut' }, 0.05);
          tl.to(rightDoorRef.current, { rotationY: 102, duration: 2.0, ease: 'power2.inOut' }, 0.05);
        }
        if (leftDoorShadowRef.current && rightDoorShadowRef.current) {
          tl.to([leftDoorShadowRef.current, rightDoorShadowRef.current], { opacity: 0.5, duration: 1.45, ease: 'power2.inOut' }, 0.25);
        }

        // === SCENE 2 → SCENE 3: Brief poised pause (2.05 → 2.65 s), then SAME curtains cinch into knots! ===
        // Fade tie-back cord & tassel onto the fabric right as it begins gathering inward
        [leftCurtainRef.current?.cordWrap, rightCurtainRef.current?.cordWrap].forEach((wrap) => {
          if (wrap) tl.to(wrap, { opacity: 1, duration: 0.45, ease: 'power2.out' }, 2.55);
        });

        // Step A: Waist cinches sharply inward exposing central fountain FIRST (2.65 → 3.70 s)
        scheduleKnotStep(tl, leftCurtainRef.current, KNOT_CURTAIN_STATES.midKnot, 2.65, 1.05, 'power2.in');
        scheduleKnotStep(tl, rightCurtainRef.current, KNOT_CURTAIN_STATES.midKnot, 2.65, 1.05, 'power2.in');

        // Step B: Pulls tight into the final graceful open knot framing the palace garden (3.70 → 4.85 s)
        scheduleKnotStep(tl, leftCurtainRef.current, KNOT_CURTAIN_STATES.open, 3.7, 1.15, 'power2.out');
        scheduleKnotStep(tl, rightCurtainRef.current, KNOT_CURTAIN_STATES.open, 3.7, 1.15, 'power2.out');

        // === SCENE 4: Gentle depth settle on stationary blush palace garden ===
        if (gardenRef.current) {
          tl.to(gardenRef.current, { scale: 1, duration: 2.1, ease: 'power2.out' }, 2.8);
        }

        // === SCENE 5: Cursive ink-write calligraphy reveal matching `refr.mp4` ===
        const root = revealLinesRef.current;
        if (root) {
          const greeting = root.querySelector<HTMLElement>('[data-part="greeting"]');
          const opening = root.querySelector<HTMLElement>('[data-part="opening"]');
          const name1 = root.querySelector<HTMLElement>('[data-part="name-1"]');
          const amp = root.querySelector<HTMLElement>('[data-part="amp"]');
          const name2 = root.querySelector<HTMLElement>('[data-part="name-2"]');
          const tagline = root.querySelector<HTMLElement>('[data-part="tagline"]');

          let t = 4.95;
          if (greeting) {
            tl.to(greeting, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, t);
            t += 0.28;
          }
          if (opening) {
            tl.to(opening, { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' }, t);
            t += 0.56;
          }
          if (name1) {
            tl.to(name1, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, ease: 'power1.inOut' }, t);
            t += 0.85;
          }
          if (amp) {
            tl.to(amp, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, t);
            t += 0.3;
          }
          if (name2) {
            tl.to(name2, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.95, ease: 'power1.inOut' }, t);
            t += 0.85;
          }
          if (tagline) {
            tl.to(tagline, { opacity: 1, y: 0, duration: 0.65, ease: 'power2.out' }, t);
            t += 0.4;
          }
          if (scrollCueRef.current) {
            tl.to(scrollCueRef.current, { opacity: 1, y: 0, duration: 0.52, ease: 'power2.out' }, t);
          }
        }

        tl.to({}, { duration: 0.3 });
      } catch {
        completeAndUnlock();
      }
    },
    [completeAndUnlock, config.music.enabled, onStartMusic, phase]
  );

  const handleStageKeyDown = (e: React.KeyboardEvent) => {
    if (phase !== 'closed') return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerEntrance(true);
    }
  };

  const isInteractiveOverlay = phase === 'loading' || phase === 'closed' || phase === 'animating';
  const widthExpr = `min(100vw, ${(ratio * 100).toFixed(2)}dvh)`;
  const heightExpr = `min(100dvh, ${(100 / ratio).toFixed(2)}vw)`;

  return (
    <section
      ref={stageRef}
      id="hero-sanctuary"
      aria-label="Wedding Invitation Opening"
      className={`entrance-stage relative flex items-center justify-center border-b border-gold/40 overflow-hidden bg-[#FBE9E4] ${
        isInteractiveOverlay ? 'z-30' : 'z-10'
      }`}
    >
      {/* Blush ambient backdrop on desktop/tablet */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, #FFF6F3 0%, #F9E6E0 58%, #EFD6CF 100%)',
        }}
      />

      {/* Centered portrait stage matching exact 509×628 proportions */}
      <div
        className="doorway-frame"
        style={{
          width: widthExpr,
          height: heightExpr,
          maxWidth: '100vw',
          maxHeight: '100dvh',
          boxShadow: '0 24px 80px rgba(108, 78, 70, 0.24)',
        }}
      >
        {/* LAYER 1: Stationary curtain-free blush palace garden & fountain */}
        <div ref={gardenRef} className="absolute inset-0 z-0 will-change-transform">
          <CourtyardBackdrop customSrc={assets?.backdrop} />
        </div>

        {/* LAYER 2: ONE SINGLE physical silk curtain pair that compresses & knots into tie-backs! */}
        {hasCurtainPair && (
          <>
            <SingleKnotCurtainHalf
              side="left"
              src={assets!.leftCurtain!}
              initialState={phase === 'revealed' ? 'open' : 'closed'}
              registerHandles={registerLeft}
            />
            <SingleKnotCurtainHalf
              side="right"
              src={assets!.rightCurtain!}
              initialState={phase === 'revealed' ? 'open' : 'closed'}
              registerHandles={registerRight}
            />
          </>
        )}

        {/* LAYER 3: Stationary transparent 4-swag pearl-beaded top valance */}
        {hasCurtainPair && (
          <div className="pointer-events-none absolute inset-x-0 top-0 z-[14] h-[15.29%]" aria-hidden="true">
            <img
              src={assets!.valance}
              alt=""
              className="h-full w-full object-fill select-none"
              draggable={false}
            />
          </div>
        )}

        {/* LAYER 4: Minimal royal calligraphy centered cleanly between the knotted curtains */}
        <div
          ref={revealLinesRef}
          className={`absolute z-[15] flex flex-col items-center justify-center text-center ${
            phase === 'revealed' ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
          style={{
            top: '14%',
            bottom: '39%',
            left: '21%',
            right: '21%',
          }}
        >
          {guestName && (
            <p
              data-fade-item
              data-part="greeting"
              style={phase === 'revealed' ? undefined : { opacity: 0, transform: 'translateY(12px)' }}
              className="mb-3 short:mb-1 rounded-full border border-gold/55 bg-ivory/85 px-3 short:px-2 py-0.5 short:py-0 font-heading text-[10px] sm:text-[11px] short:text-[7px] short:whitespace-nowrap tracking-[0.14em] uppercase text-ink shadow-sm"
            >
              {config.invitation.personalGreetingPrefix[language]} {guestName}
            </p>
          )}

          <p
            data-fade-item
            data-part="opening"
            style={phase === 'revealed' ? undefined : { opacity: 0, transform: 'translateY(12px)' }}
            className="font-heading italic text-[16px] sm:text-[19px] short:text-[9px] text-[#7D6C67] tracking-[0.02em] leading-snug"
          >
            {config.invitation.openingLine[language]}
          </p>

          <h1
            data-write-item
            data-part="name-1"
            style={phase === 'revealed' ? undefined : { clipPath: 'inset(0% 100% 0% 0%)' }}
            className={`mt-4 short:mt-1 px-2 text-[3.3rem] sm:text-[4.35rem] short:text-[26px] text-[#5B4F4B] leading-[1.08] ${
              language === 'hi' ? 'font-hindi font-medium' : 'font-script font-normal'
            }`}
          >
            {firstPerson.name}
          </h1>

          <span
            data-fade-item
            data-part="amp"
            style={phase === 'revealed' ? undefined : { opacity: 0, transform: 'translateY(10px)' }}
            className="my-1.5 short:my-0.5 font-heading italic text-[1.75rem] sm:text-[2.2rem] short:text-[13px] text-[#9E887B] leading-none"
          >
            &amp;
          </span>

          <p
            data-write-item
            data-part="name-2"
            style={phase === 'revealed' ? undefined : { clipPath: 'inset(0% 100% 0% 0%)' }}
            className={`px-2 text-[3.3rem] sm:text-[4.35rem] short:text-[26px] text-[#5B4F4B] leading-[1.08] ${
              language === 'hi' ? 'font-hindi font-medium' : 'font-script font-normal'
            }`}
          >
            {secondPerson.name}
          </p>

          <div
            data-fade-item
            data-part="tagline"
            style={phase === 'revealed' ? undefined : { opacity: 0, transform: 'translateY(12px)' }}
            className="mt-5 short:mt-1.5 flex flex-col items-center"
          >
            <div className="flex items-center justify-center gap-2.5 mb-2.5 short:mb-1" aria-hidden="true">
              <span className="h-px w-10 sm:w-14 bg-gradient-to-r from-transparent to-[#C9AA79]/85" />
              <span className="h-1.5 w-1.5 rotate-45 bg-[#C9AA79]" />
              <span className="h-px w-10 sm:w-14 bg-gradient-to-l from-transparent to-[#C9AA79]/85" />
            </div>
            <p className="font-heading text-[11px] sm:text-[13px] short:text-[7.5px] uppercase tracking-[0.26em] text-[#6B5B57] font-medium">
              {taglineText}
            </p>
            <p className="mt-1.5 short:mt-0.5 font-heading italic text-[13px] sm:text-[15px] short:text-[8px] text-[#7D6C67]">
              {config.date.fullDateLabel[language]} · {config.venue.city.split(',')[0]}
            </p>
          </div>
        </div>

        {/* Discreet SCROLL cue on pale stone floor below the fountain */}
        <button
          ref={scrollCueRef}
          type="button"
          onClick={handleScrollDown}
          style={phase === 'revealed' ? undefined : { opacity: 0, transform: 'translateY(8px)' }}
          className={`absolute bottom-[3.2%] left-1/2 -translate-x-1/2 z-[16] inline-flex flex-col items-center gap-0.5 font-body text-[9px] sm:text-[10px] short:text-[6.5px] uppercase tracking-[0.26em] text-[#7A6862] hover:text-[#3F3330] transition-colors cursor-pointer ${
            phase === 'revealed' ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <span>{language === 'hi' ? 'स्क्रॉल करें' : 'Scroll'}</span>
          <ChevronDown className="h-3 w-3 short:h-2 short:w-2 text-[#A37B4E] animate-gentle-float" strokeWidth={1.6} />
        </button>

        {/* Warm center seam glow */}
        {phase !== 'revealed' && (
          <div
            ref={centerGlowRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-[18] w-8 -translate-x-1/2 opacity-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(255,248,236,0) 0%, rgba(255,250,242,0.92) 50%, rgba(255,248,236,0) 100%)',
            }}
          />
        )}

        {/* LAYER 5: Ornate sage-green double doors + blush "TAP TO OPEN" plaque */}
        {phase !== 'revealed' && (
          <div className="pointer-events-none absolute inset-0 z-20 flex" style={{ perspective: '1450px' }}>
            <div ref={leftDoorRef} className="door-leaf-3d door-leaf-left h-full w-1/2">
              <DoorArtwork side="left" customSrc={assets?.leftDoor} />
              <PlaqueHalf side="left" label={config.ui.tapToOpen[language]} customSrc={assets?.plaque} />
              <div
                ref={leftDoorShadowRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0"
                style={{
                  background: 'linear-gradient(90deg, rgba(50,42,32,0.48) 0%, rgba(50,42,32,0.08) 100%)',
                }}
              />
              <div className="door-edge-right" aria-hidden="true" />
            </div>

            <div ref={rightDoorRef} className="door-leaf-3d door-leaf-right h-full w-1/2">
              <DoorArtwork side="right" customSrc={assets?.rightDoor} />
              <PlaqueHalf side="right" label={config.ui.tapToOpen[language]} customSrc={assets?.plaque} />
              <div
                ref={rightDoorShadowRef}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0"
                style={{
                  background: 'linear-gradient(270deg, rgba(50,42,32,0.48) 0%, rgba(50,42,32,0.08) 100%)',
                }}
              />
              <div className="door-edge-left" aria-hidden="true" />
            </div>
          </div>
        )}

        {/* Interactive full-cover tap trigger & quiet controls */}
        {(phase === 'loading' || phase === 'closed') && (
          <>
            <button
              type="button"
              onClick={() => triggerEntrance(true)}
              onKeyDown={handleStageKeyDown}
              disabled={phase === 'loading'}
              aria-label={config.ui.tapToOpen[language]}
              className="absolute inset-0 z-30 flex items-center justify-center bg-transparent cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-8 focus-visible:outline-gold-deep"
            >
              <span
                ref={plaquePulseRef}
                aria-hidden="true"
                className={`pointer-events-none absolute left-1/2 top-1/2 h-[240px] w-[280px] rounded-full ${
                  phase === 'closed' ? 'plaque-pulse' : 'opacity-0'
                }`}
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(255, 246, 232, 0.34) 0%, rgba(201, 170, 121, 0.16) 55%, transparent 74%)',
                }}
              />
              {phase === 'loading' && (
                <span className="mt-48 rounded-full bg-ivory/95 px-4 py-1.5 font-body text-[11px] uppercase tracking-[0.2em] text-ink-muted shadow-sm">
                  {config.ui.preparingText[language]}…
                </span>
              )}
            </button>

            {phase === 'closed' && config.music.enabled && (
              <div className="absolute inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 flex justify-center">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    triggerEntrance(false);
                  }}
                  className="rounded-full border border-gold/80 bg-ivory/95 px-5 py-1.5 font-body text-[11px] font-medium tracking-[0.14em] uppercase text-ink hover:bg-ivory transition-colors shadow-sm"
                >
                  {config.ui.openWithoutMusic[language]}
                </button>
              </div>
            )}
          </>
        )}

        {phase === 'animating' && (
          <div className="absolute inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 flex justify-center">
            <button
              type="button"
              onClick={handleSkip}
              className="rounded-full border border-gold/65 bg-ivory/90 px-5 py-1.5 font-body text-[10.5px] font-medium uppercase tracking-[0.2em] text-[#5B4F4B] shadow-sm hover:bg-ivory transition-colors"
            >
              {language === 'hi' ? 'छोड़ें' : 'Skip Intro'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
