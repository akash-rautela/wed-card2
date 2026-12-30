import React from 'react';

interface CurtainStateGeometry {
  body: string;
  /** Soft inner highlight ridge tracing the concave draped edge */
  innerEdge: string;
  /** Cascading lower hem contour */
  hemEdge: string;
  /** Secondary angled silk pleat curves converging from valance into the waist tie */
  pleat1: string;
  pleat2: string;
  pleat3: string;
  pleat4: string;
  pleat5: string;
  /** Braided tie-back cord wrapping around the cinched waist */
  cord: string;
  /** Tassel hang position */
  tasselX: number;
  tasselY: number;
  /** Soft back cascade peeking just behind the outer tapered drape when open */
  cascadeOpacity: number;
}

/**
 * Exact command-matched SVG geometries matching the user's reference curtain screenshot:
 * - Warm creamy blush-ivory / soft champagne silk palette
 * - Top: wide beneath the 4-swag pearl-beaded valance
 * - Upper sweep: graceful concave curve sweeping sharply into the cinched outer waist tie-back
 * - Tie-back: angled braided ivory-champagne cord + rounded bell tassel hanging cleanly straight down
 * - Lower cascade: slender layered tapered jabot folds ending cleanly above the cypress trees & rose urns
 * - NO hard dark dashed gold vertical edge — soft natural silk folds!
 *
 * Every path keeps the exact same command sequence across closed / midOpen / open so GSAP
 * morphs them like real weighted silk with zero skewX distortion or detached seams.
 */
export const CURTAIN_STATES: Record<'closed' | 'midOpen' | 'open', CurtainStateGeometry> = {
  // Full closed W-shaped silk curtain tied at the waist with center bow
  closed: {
    body: 'M 0 0 L 300 0 L 300 80 C 300 185 294 275 280 340 C 294 425 300 560 300 725 C 266 865 212 956 148 956 C 84 956 28 866 0 730 Z',
    innerEdge: 'M 297 0 L 297 80 C 297 185 291 275 277 340 C 291 425 297 560 297 725',
    hemEdge: 'M 297 725 C 266 865 212 956 148 956 C 84 956 28 866 0 730',
    pleat1: 'M 42 40 C 44 170 40 280 36 340 C 38 470 36 660 34 835',
    pleat2: 'M 98 40 C 102 170 96 280 90 340 C 94 470 92 700 88 912',
    pleat3: 'M 156 40 C 160 170 152 280 144 340 C 150 470 148 720 144 948',
    pleat4: 'M 212 40 C 216 170 206 280 198 340 C 206 470 204 710 200 912',
    pleat5: 'M 262 40 C 266 170 256 280 246 340 C 254 470 256 670 254 836',
    cord: 'M 0 318 C 72 340 174 358 280 340',
    tasselX: 280,
    tasselY: 342,
    cascadeOpacity: 0,
  },
  // Mid transition: bottom sweeps cleanly outward & upward toward the outer tie-back waist
  midOpen: {
    body: 'M 0 0 L 236 0 L 218 80 C 194 178 168 265 138 340 C 132 425 124 535 112 652 C 98 730 74 786 50 794 C 24 800 8 762 0 712 Z',
    innerEdge: 'M 233 0 L 215 80 C 191 178 165 265 135 340 C 129 425 121 535 109 652',
    hemEdge: 'M 109 652 C 98 730 74 786 50 794 C 24 800 8 762 0 712',
    pleat1: 'M 28 40 C 26 165 24 270 22 340 C 22 465 20 620 18 745',
    pleat2: 'M 72 40 C 68 165 56 270 46 340 C 46 465 44 630 40 772',
    pleat3: 'M 118 40 C 110 165 92 270 74 340 C 72 465 68 625 60 776',
    pleat4: 'M 164 40 C 148 165 122 270 102 340 C 98 465 92 615 82 742',
    pleat5: 'M 206 40 C 186 165 154 270 128 340 C 120 465 112 585 100 662',
    cord: 'M 0 302 C 36 322 86 346 138 340',
    tasselX: 138,
    tasselY: 342,
    cascadeOpacity: 0.4,
  },
  // Open resting state — faithful silhouette matching the user's screenshot!
  // Wide concave upper sweep into cinched outer waist at y≈330, slender tapered cascade ending above cypress/urns.
  open: {
    body: 'M 0 0 L 146 0 L 122 72 C 96 156 68 242 40 326 C 48 418 54 508 54 576 C 50 618 42 646 30 656 C 18 666 6 654 0 644 Z',
    innerEdge: 'M 143 0 L 119 72 C 93 156 65 242 37 326 C 45 418 51 508 51 576',
    hemEdge: 'M 51 576 C 48 618 40 646 28 656 C 18 666 6 654 0 644',
    pleat1: 'M 18 32 C 14 135 12 245 10 326 C 12 435 12 545 10 642',
    pleat2: 'M 48 32 C 38 135 28 245 18 326 C 22 435 22 552 18 648',
    pleat3: 'M 78 32 C 62 135 44 245 26 326 C 32 435 32 548 26 646',
    pleat4: 'M 106 32 C 84 135 58 245 32 326 C 38 435 40 538 34 624',
    pleat5: 'M 128 32 C 100 135 68 245 38 326 C 46 420 48 512 44 584',
    cord: 'M 0 286 C 12 302 26 320 42 330',
    tasselX: 44,
    tasselY: 332,
    cascadeOpacity: 1,
  },
};

export interface CurtainPanelHandles {
  body: SVGPathElement | null;
  clip: SVGPathElement | null;
  innerGold: SVGPathElement | null;
  innerPearl: SVGPathElement | null;
  hemGold: SVGPathElement | null;
  hemPearl: SVGPathElement | null;
  cord: SVGPathElement | null;
  cordHighlight: SVGPathElement | null;
  tassel: SVGGElement | null;
  pleats?: Array<SVGPathElement | null>;
}

interface CurtainArtworkProps {
  side: 'left' | 'right';
  initialState?: 'closed' | 'open';
  customSrc?: string;
  registerHandles?: (handles: CurtainPanelHandles) => void;
}

/**
 * Soft creamy-blush champagne silk curtain matching the exact reference silhouette:
 *  - Wide upper curve sweeping diagonally from the beaded valance into a tight waist tie-back
 *  - Braided ivory-champagne cord + rounded bell tassel hanging cleanly straight down
 *  - Slender tapered jabot cascade ending cleanly above the cypress trees & blush floral urns
 *  - Soft natural silk pleats (no harsh dark dashed vertical borders)
 */
export const CurtainPanel: React.FC<CurtainArtworkProps> = ({
  side,
  initialState = 'closed',
  customSrc,
  registerHandles,
}) => {
  const isLeft = side === 'left';
  const handlesRef = React.useRef<CurtainPanelHandles>({
    body: null,
    clip: null,
    innerGold: null,
    innerPearl: null,
    hemGold: null,
    hemPearl: null,
    cord: null,
    cordHighlight: null,
    tassel: null,
    pleats: [],
  });

  React.useEffect(() => {
    registerHandles?.(handlesRef.current);
  }, [registerHandles]);

  if (customSrc) {
    return (
      <img
        src={customSrc}
        alt=""
        aria-hidden="true"
        className="h-full w-full object-cover select-none pointer-events-none"
        draggable={false}
      />
    );
  }

  const g = CURTAIN_STATES[initialState];

  return (
    <div className="relative h-full w-full select-none pointer-events-none" aria-hidden="true">
      <svg
        viewBox="0 0 300 960"
        preserveAspectRatio="none"
        className="h-full w-full block"
        style={{
          transform: isLeft ? undefined : 'scaleX(-1)',
          filter: isLeft
            ? 'drop-shadow(8px 4px 18px rgba(108, 84, 78, 0.14))'
            : 'drop-shadow(-8px 4px 18px rgba(108, 84, 78, 0.14))',
        }}
        fill="none"
      >
        <defs>
          <clipPath id={`curtainShape-${side}`}>
            <path ref={(el) => { handlesRef.current.clip = el; }} d={g.body} />
          </clipPath>

          {/* Warm creamy blush-ivory champagne silk base (exact match to reference tone) */}
          <linearGradient id={`creamSilk-${side}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E6CEC6" />
            <stop offset="14%" stopColor="#FBF1EC" />
            <stop offset="28%" stopColor="#E5CBC3" />
            <stop offset="44%" stopColor="#FFF7F3" />
            <stop offset="58%" stopColor="#E1C4BB" />
            <stop offset="74%" stopColor="#F9ECE7" />
            <stop offset="88%" stopColor="#DEC0B7" />
            <stop offset="100%" stopColor="#D4B2A8" />
          </linearGradient>

          {/* Soft directional drape lighting: deep under valance, luminous belly, soft fade at hem */}
          <linearGradient id={`creamLight-${side}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(136, 102, 92, 0.28)" />
            <stop offset="11%" stopColor="rgba(136, 102, 92, 0.04)" />
            <stop offset="34%" stopColor="rgba(255, 252, 248, 0.26)" />
            <stop offset="52%" stopColor="rgba(156, 118, 106, 0.14)" />
            <stop offset="100%" stopColor="rgba(250, 240, 236, 0.12)" />
          </linearGradient>

          {/* Creamy pearl-champagne cord & bell tassel gradient */}
          <linearGradient id={`creamCord-${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF8F0" />
            <stop offset="45%" stopColor="#E9D6C4" />
            <stop offset="100%" stopColor="#C8A992" />
          </linearGradient>

          <linearGradient id={`tasselBell-${side}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#D8BCAA" />
            <stop offset="38%" stopColor="#FFF5EC" />
            <stop offset="72%" stopColor="#E8D2C2" />
            <stop offset="100%" stopColor="#C4A38D" />
          </linearGradient>
        </defs>

        {/* Secondary soft sheer outer column running quietly down behind the rose urns (matches reference side border!) */}
        {initialState === 'open' && (
          <path
            d="M 0 0 L 18 0 L 18 960 L 0 960 Z"
            fill="rgba(249, 236, 231, 0.85)"
            stroke="rgba(218, 192, 182, 0.35)"
            strokeWidth="1"
          />
        )}

        {/* Main creamy blush silk curtain body */}
        <path
          ref={(el) => { handlesRef.current.body = el; }}
          d={g.body}
          fill={`url(#creamSilk-${side})`}
        />
        <path
          d={g.body}
          fill={`url(#creamLight-${side})`}
          clipPath={`url(#curtainShape-${side})`}
        />

        {/* Realistic sculpted curved pleats flowing diagonally into the waist & cascading down */}
        <g clipPath={`url(#curtainShape-${side})`}>
          <path
            ref={(el) => {
              if (!handlesRef.current.pleats) handlesRef.current.pleats = [];
              handlesRef.current.pleats[0] = el;
            }}
            d={g.pleat1}
            stroke="rgba(166, 128, 118, 0.28)"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            ref={(el) => {
              if (!handlesRef.current.pleats) handlesRef.current.pleats = [];
              handlesRef.current.pleats[1] = el;
            }}
            d={g.pleat2}
            stroke="rgba(255, 252, 249, 0.65)"
            strokeWidth="5.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            ref={(el) => {
              if (!handlesRef.current.pleats) handlesRef.current.pleats = [];
              handlesRef.current.pleats[2] = el;
            }}
            d={g.pleat3}
            stroke="rgba(156, 118, 108, 0.32)"
            strokeWidth="6"
            strokeLinecap="round"
            fill="none"
          />
          <path
            ref={(el) => {
              if (!handlesRef.current.pleats) handlesRef.current.pleats = [];
              handlesRef.current.pleats[3] = el;
            }}
            d={g.pleat4}
            stroke="rgba(255, 251, 248, 0.6)"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            ref={(el) => {
              if (!handlesRef.current.pleats) handlesRef.current.pleats = [];
              handlesRef.current.pleats[4] = el;
            }}
            d={g.pleat5}
            stroke="rgba(148, 110, 100, 0.3)"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Soft silk inner rim highlight (subtle cream/champagne — NO harsh dark dashes!) */}
        <path
          ref={(el) => { handlesRef.current.innerGold = el; }}
          d={g.innerEdge}
          stroke="rgba(208, 174, 158, 0.65)"
          strokeWidth="1.6"
          fill="none"
        />
        <path
          ref={(el) => { handlesRef.current.innerPearl = el; }}
          d={g.innerEdge}
          stroke="rgba(255, 250, 245, 0.72)"
          strokeWidth="1"
          fill="none"
        />

        {/* Soft finished hem contour */}
        <path
          ref={(el) => { handlesRef.current.hemGold = el; }}
          d={g.hemEdge}
          stroke="rgba(204, 168, 152, 0.62)"
          strokeWidth="1.6"
          fill="none"
        />
        <path
          ref={(el) => { handlesRef.current.hemPearl = el; }}
          d={g.hemEdge}
          stroke="rgba(255, 249, 244, 0.7)"
          strokeWidth="0.9"
          fill="none"
        />

        {/* Soft braided ivory-champagne tie-back cord hugging the cinched waist */}
        <path
          ref={(el) => { handlesRef.current.cord = el; }}
          d={g.cord}
          stroke={`url(#creamCord-${side})`}
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
        />
        <path
          ref={(el) => { handlesRef.current.cordHighlight = el; }}
          d={g.cord}
          stroke="rgba(182, 148, 126, 0.55)"
          strokeWidth="2"
          strokeDasharray="3.5 5"
          strokeLinecap="round"
          fill="none"
        />

        {/* Rounded creamy-champagne bell tassel hanging cleanly straight down */}
        <g
          ref={(el) => { handlesRef.current.tassel = el; }}
          transform={`translate(${g.tasselX} ${g.tasselY})`}
          style={{ filter: 'drop-shadow(1px 3px 4px rgba(108, 84, 72, 0.22))' }}
        >
          {/* Delicate braided hang string */}
          <line x1="0" y1="0" x2="0" y2="38" stroke="#DEC5B4" strokeWidth="3.2" />
          {/* Tassel crown bead */}
          <circle cx="0" cy="40" r="6.5" fill={`url(#tasselBell-${side})`} stroke="#C7AA94" strokeWidth="0.8" />
          {/* Tassel neck collar */}
          <ellipse cx="0" cy="48" rx="8" ry="4" fill="#E3C8B6" stroke="#C4A48D" strokeWidth="0.7" />
          {/* Soft plump silk bell skirt */}
          <path
            d="M -7 50 C -9 66 -12 86 -13 102 C -7 106 7 106 13 102 C 12 86 9 66 7 50 Z"
            fill={`url(#tasselBell-${side})`}
            stroke="#C9AC96"
            strokeWidth="0.6"
          />
          <line x1="-4" y1="53" x2="-6" y2="103" stroke="#FFF9F3" strokeWidth="0.9" opacity="0.6" />
          <line x1="0" y1="53" x2="0" y2="104" stroke="#BFA08A" strokeWidth="0.8" opacity="0.45" />
          <line x1="4" y1="53" x2="6" y2="103" stroke="#FFF9F3" strokeWidth="0.9" opacity="0.6" />
        </g>
      </svg>
    </div>
  );
};

/**
 * Soft creamy-champagne center bow holding the closed W-drape curtains together.
 */
export const CurtainCenterTie: React.FC = () => (
  <svg
    viewBox="0 0 180 120"
    aria-hidden="true"
    className="pointer-events-none h-24 w-36 select-none"
    style={{ filter: 'drop-shadow(0 6px 12px rgba(108, 84, 72, 0.22))' }}
    fill="none"
  >
    <defs>
      <linearGradient id="tieBowCream" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FFF7F0" />
        <stop offset="50%" stopColor="#E6CFC0" />
        <stop offset="100%" stopColor="#C7A590" />
      </linearGradient>
    </defs>
    <path
      d="M 90 42 C 62 12, 22 18, 28 48 C 34 72, 68 62, 90 46 Z"
      fill="url(#tieBowCream)"
      stroke="#BFA08A"
      strokeWidth="1.2"
    />
    <path
      d="M 90 42 C 118 12, 158 18, 152 48 C 146 72, 112 62, 90 46 Z"
      fill="url(#tieBowCream)"
      stroke="#BFA08A"
      strokeWidth="1.2"
    />
    <path
      d="M 86 48 C 72 72, 60 92, 48 112 L 62 106 L 68 114 C 76 94, 84 74, 90 52 Z"
      fill="url(#tieBowCream)"
    />
    <path
      d="M 94 48 C 108 72, 120 92, 132 112 L 118 106 L 112 114 C 104 94, 96 74, 90 52 Z"
      fill="url(#tieBowCream)"
    />
    <ellipse cx="90" cy="45" rx="11" ry="9" fill="#F3E1D4" stroke="#B69580" strokeWidth="1.3" />
  </svg>
);

/**
 * 4-swag creamy blush-ivory pelmet/valance with fine soft pearl-bead fringe along every arch,
 * matching the exact top header in the reference screenshot!
 */
export const CurtainValance: React.FC = () => (
  <svg
    viewBox="0 0 600 92"
    preserveAspectRatio="none"
    aria-hidden="true"
    className="pointer-events-none absolute top-0 inset-x-0 w-full h-16 sm:h-20 select-none z-20"
    style={{ filter: 'drop-shadow(0 6px 12px rgba(108, 84, 78, 0.16))' }}
  >
    <defs>
      <linearGradient id="creamValance" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FFF7F2" />
        <stop offset="48%" stopColor="#F2DFD8" />
        <stop offset="100%" stopColor="#DFC2B9" />
      </linearGradient>
    </defs>

    {/* Four overlapping graceful swags meeting at exact top center (x = 300) */}
    <path
      d="M0 0 L600 0 L600 66 C560 72 522 52 500 22 C455 76 355 76 300 6 C245 76 145 76 100 22 C78 52 40 72 0 66 Z"
      fill="url(#creamValance)"
    />

    {/* Layered curved silk drape folds inside every swag */}
    {/* Outer left swag folds */}
    <path d="M0 44 C36 52 68 38 94 12" stroke="#D9B8AE" strokeWidth="2.2" fill="none" opacity="0.65" />
    <path d="M0 24 C28 32 54 20 74 4" stroke="#FFFFFF" strokeWidth="1.5" fill="none" opacity="0.65" />
    {/* Inner left deep swag folds */}
    <path d="M116 14 C156 58 242 58 286 6" stroke="#D9B8AE" strokeWidth="2.4" fill="none" opacity="0.68" />
    <path d="M138 6 C172 42 230 42 268 4" stroke="#FFFFFF" strokeWidth="1.6" fill="none" opacity="0.7" />
    {/* Inner right deep swag folds */}
    <path d="M314 6 C358 58 444 58 484 14" stroke="#D9B8AE" strokeWidth="2.4" fill="none" opacity="0.68" />
    <path d="M332 4 C370 42 428 42 462 6" stroke="#FFFFFF" strokeWidth="1.6" fill="none" opacity="0.7" />
    {/* Outer right swag folds */}
    <path d="M506 12 C532 38 564 52 600 44" stroke="#D9B8AE" strokeWidth="2.2" fill="none" opacity="0.65" />
    <path d="M526 4 C546 20 572 32 600 24" stroke="#FFFFFF" strokeWidth="1.5" fill="none" opacity="0.65" />

    {/* Fine champagne-cream trim line + soft rounded pearl fringe beads */}
    <path
      d="M0 66 C40 72 78 52 100 22 C145 76 245 76 300 6 C355 76 455 76 500 22 C522 52 560 72 600 66"
      stroke="#CFAF9E"
      strokeWidth="2"
      fill="none"
    />
    <path
      d="M0 70 C40 76 78 56 100 26 C145 80 245 80 300 10 C355 80 455 80 500 26 C522 56 560 76 600 70"
      stroke="#FFF8F2"
      strokeWidth="4.2"
      strokeDasharray="0.8 7.2"
      strokeLinecap="round"
      fill="none"
    />
  </svg>
);
