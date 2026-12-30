import React from 'react';

interface ScallopedArchFrameProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  variant?: 'tall' | 'card' | 'wide';
  background?: 'ivory' | 'blush' | 'sage' | 'transparent';
}

/**
 * Heirloom 3D Scalloped Indian Mughal Arch Frame.
 * Multi-layered letterpress depth:
 *  - Ambient soft drop shadow & directional warm outer rim
 *  - Heavy antique-brass outer scalloped outline (2.8px)
 *  - Pearl-bead dashed filigree line between borders
 *  - Inner crisp champagne-gold hairline with recessed inner bevel shadow
 *  - Carved diamond lotus finials at top & bottom crowns and corner accents
 */
export const ScallopedArchFrame: React.FC<ScallopedArchFrameProps> = ({
  children,
  className = '',
  innerClassName = '',
  variant = 'card',
  background = 'ivory',
}) => {
  const topFillMap: Record<string, string> = {
    ivory: '#FFFDF8',
    blush: '#FCF3F6',
    sage: '#F5F7F0',
    transparent: 'none',
  };

  const bottomFillMap: Record<string, string> = {
    ivory: '#F4EEE2',
    blush: '#F1DCE3',
    sage: '#E4E9DA',
    transparent: 'none',
  };

  const bgGradientMap: Record<string, string> = {
    ivory: 'linear-gradient(180deg, #FFFDF8 0%, #FAF7F0 48%, #F4EEE2 100%)',
    blush: 'linear-gradient(180deg, #FCF3F6 0%, #F7E8ED 52%, #F1DCE3 100%)',
    sage: 'linear-gradient(180deg, #F5F7F0 0%, #ECEFE4 52%, #E4E9DA 100%)',
    transparent: 'none',
  };

  const topViewBox = '0 0 400 72';
  const topOuterPath =
    'M 6 72 L 6 58 C 20 58 28 46 38 40 C 56 30 82 32 104 22 C 128 12 152 14 176 8 C 188 5 196 3 200 2 C 204 3 212 5 224 8 C 248 14 272 12 296 22 C 318 32 344 30 362 40 C 372 46 380 58 394 58 L 394 72';
  const topMidPearl =
    'M 10 72 L 10 59.5 C 23 59.5 31 48 41 42.5 C 58.5 33 84 35 106 25 C 129.5 15 153 17 177 11 C 188.5 8 196 6 200 5 C 204 6 211.5 8 223 11 C 247 17 270.5 15 294 25 C 316 35 341.5 33 359 42.5 C 369 48 377 59.5 390 59.5 L 390 72';
  const topInnerPath =
    'M 14 72 L 14 61 C 26 61 34 50 44 45 C 61 36 86 38 108 28 C 131 18 154 20 178 14 C 189 11 196 9 200 8 C 204 9 211 11 222 14 C 246 20 269 18 292 28 C 314 38 339 36 356 45 C 366 50 374 61 386 61 L 386 72';

  const isTall = variant === 'tall';
  const uid = React.useId().replace(/:/g, '');

  return (
    <div
      className={`relative flex flex-col ${className}`}
      style={{
        filter: 'drop-shadow(0 16px 26px rgba(64, 52, 42, 0.16)) drop-shadow(0 4px 8px rgba(142, 111, 62, 0.12))',
      }}
    >
      {/* Top Ornate Scalloped Arch Crown */}
      <svg
        viewBox={topViewBox}
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`block shrink-0 w-full ${isTall ? 'h-14 sm:h-16 md:h-20' : variant === 'wide' ? 'h-10 sm:h-12' : 'h-11 sm:h-14'}`}
      >
        <defs>
          <linearGradient id={`archBrass-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#A68247" />
            <stop offset="28%" stopColor="#E4CAA0" />
            <stop offset="50%" stopColor="#C9AA79" />
            <stop offset="72%" stopColor="#E7CFA8" />
            <stop offset="100%" stopColor="#9C783F" />
          </linearGradient>
        </defs>
        <path d={`${topOuterPath} Z`} fill={topFillMap[background]} />
        {/* Soft recessed crown shadow inside outer rim */}
        <path
          d={topInnerPath}
          fill="none"
          stroke="rgba(142, 111, 62, 0.16)"
          strokeWidth="6"
          vectorEffect="non-scaling-stroke"
        />
        {/* Outer burnished antique-gold bezel */}
        <path
          d={topOuterPath}
          fill="none"
          stroke={`url(#archBrass-${uid})`}
          strokeWidth="2.8"
          vectorEffect="non-scaling-stroke"
        />
        {/* Subtle dark edge carve line for tactile depth */}
        <path
          d={topOuterPath}
          fill="none"
          stroke="#7E5F2E"
          strokeWidth="0.7"
          strokeOpacity="0.45"
          vectorEffect="non-scaling-stroke"
        />
        {/* Delicate pearl-bead filigree fillet */}
        <path
          d={topMidPearl}
          fill="none"
          stroke="#C9AA79"
          strokeWidth="1.2"
          strokeDasharray="1.8 5"
          strokeLinecap="round"
          strokeOpacity="0.78"
          vectorEffect="non-scaling-stroke"
        />
        {/* Crisp inner hairline border */}
        <path
          d={topInnerPath}
          fill="none"
          stroke="#B79258"
          strokeWidth="1.15"
          vectorEffect="non-scaling-stroke"
          opacity="0.92"
        />
        {/* Diamond crest finial at crown peak */}
        <g transform="translate(200 5)">
          <path d="M0 -4 L4 0 L0 4 L-4 0 Z" fill="#E8CFA5" stroke="#8C6A34" strokeWidth="0.9" />
          <circle cx="0" cy="0" r="1.2" fill="#8C6A34" />
        </g>
        {/* Tiny flanking cusp jewels */}
        <circle cx="41" cy="42.5" r="1.8" fill="#DFC394" stroke="#8C6A34" strokeWidth="0.6" />
        <circle cx="359" cy="42.5" r="1.8" fill="#DFC394" stroke="#8C6A34" strokeWidth="0.6" />
      </svg>

      {/* Main Side-Bordered Body with 3-tier bevel & recessed paper shadow */}
      <div
        className="relative z-[1] flex-1 flex flex-col -my-[2px]"
        style={{
          background: bgGradientMap[background],
          borderLeft: '2.6px solid #B79258',
          borderRight: '2.6px solid #B79258',
          marginLeft: 'calc(1.5% - 1.3px)',
          marginRight: 'calc(1.5% - 1.3px)',
          paddingLeft: 'calc(2.05% - 1px)',
          paddingRight: 'calc(2.05% - 1px)',
          boxShadow:
            'inset 5px 0 12px -8px rgba(110, 82, 42, 0.28), inset -5px 0 12px -8px rgba(110, 82, 42, 0.28), inset 0 0 0 1px rgba(255, 252, 246, 0.55)',
        }}
      >
        {/* Subtle vertical dotted pearl filigree running between outer & inner gold borders */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[46%] right-[46%]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-[3px] w-px"
          style={{
            backgroundImage: 'repeating-linear-gradient(180deg, rgba(201,170,121,0.75) 0 2px, transparent 2px 7px)',
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-[3px] w-px"
          style={{
            backgroundImage: 'repeating-linear-gradient(180deg, rgba(201,170,121,0.75) 0 2px, transparent 2px 7px)',
          }}
        />

        <div
          className={`relative flex-1 ${innerClassName}`}
          style={{
            borderLeft: '1.15px solid rgba(183, 146, 88, 0.88)',
            borderRight: '1.15px solid rgba(183, 146, 88, 0.88)',
            boxShadow: 'inset 0 0 28px rgba(201, 170, 121, 0.08)',
          }}
        >
          {/* Corner diamond filigree accents inside the card body */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2 top-2 h-2 w-2 rotate-45 border border-gold/65 bg-ivory/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2 top-2 h-2 w-2 rotate-45 border border-gold/65 bg-ivory/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-2 bottom-2 h-2 w-2 rotate-45 border border-gold/65 bg-ivory/70"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2 bottom-2 h-2 w-2 rotate-45 border border-gold/65 bg-ivory/70"
          />
          {children}
        </div>
      </div>

      {/* Bottom Ornate Scalloped Arch Crown (symmetrical mirror) */}
      <svg
        viewBox={topViewBox}
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`relative z-0 block shrink-0 w-full ${isTall ? 'h-12 sm:h-14 md:h-16' : variant === 'wide' ? 'h-9 sm:h-11' : 'h-10 sm:h-12'}`}
        style={{ transform: 'scaleY(-1)' }}
      >
        <path d={`${topOuterPath} Z`} fill={bottomFillMap[background]} />
        <path
          d={topInnerPath}
          fill="none"
          stroke="rgba(142, 111, 62, 0.16)"
          strokeWidth="6"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={topOuterPath}
          fill="none"
          stroke={`url(#archBrass-${uid})`}
          strokeWidth="2.8"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={topOuterPath}
          fill="none"
          stroke="#7E5F2E"
          strokeWidth="0.7"
          strokeOpacity="0.45"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={topMidPearl}
          fill="none"
          stroke="#C9AA79"
          strokeWidth="1.2"
          strokeDasharray="1.8 5"
          strokeLinecap="round"
          strokeOpacity="0.78"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={topInnerPath}
          fill="none"
          stroke="#B79258"
          strokeWidth="1.15"
          vectorEffect="non-scaling-stroke"
          opacity="0.92"
        />
        <g transform="translate(200 5)">
          <path d="M0 -4 L4 0 L0 4 L-4 0 Z" fill="#E8CFA5" stroke="#8C6A34" strokeWidth="0.9" />
          <circle cx="0" cy="0" r="1.2" fill="#8C6A34" />
        </g>
        <circle cx="41" cy="42.5" r="1.8" fill="#DFC394" stroke="#8C6A34" strokeWidth="0.6" />
        <circle cx="359" cy="42.5" r="1.8" fill="#DFC394" stroke="#8C6A34" strokeWidth="0.6" />
      </svg>
    </div>
  );
};

/**
 * Delicate embossed floral rose & champagne-gold rule divider.
 */
export const FloralDivider: React.FC<{ className?: string; tone?: 'gold' | 'sage' }> = ({
  className = '',
  tone = 'gold',
}) => {
  const strokeColor = tone === 'sage' ? 'var(--color-sage-dark)' : 'var(--color-gold)';
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-gold/85" />
      <svg viewBox="0 0 64 24" className="h-5 w-14 shrink-0" fill="none">
        <path
          d="M22 12 C16 8, 10 9, 4 12 C10 15, 16 16, 22 12 Z"
          fill="#C5CBB0"
          fillOpacity="0.68"
          stroke={strokeColor}
          strokeWidth="0.9"
        />
        <path
          d="M42 12 C48 8, 54 9, 60 12 C54 15, 48 16, 42 12 Z"
          fill="#C5CBB0"
          fillOpacity="0.68"
          stroke={strokeColor}
          strokeWidth="0.9"
        />
        <path d="M18 10 C15 6, 13 5, 11 4" stroke={strokeColor} strokeWidth="0.8" strokeLinecap="round" />
        <path d="M46 10 C49 6, 51 5, 53 4" stroke={strokeColor} strokeWidth="0.8" strokeLinecap="round" />
        <ellipse cx="32" cy="12" rx="6.5" ry="5.5" fill="#F2DCE2" stroke={strokeColor} strokeWidth="1" />
        <path
          d="M28.5 11.5 C29.5 8.5, 34.5 8.5, 35.5 11.5 C34.5 14.5, 29.5 14.5, 28.5 11.5 Z"
          fill="#E8BCC9"
          stroke={strokeColor}
          strokeWidth="0.8"
        />
        <circle cx="32" cy="11.5" r="1.4" fill={strokeColor} />
      </svg>
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-gold/85" />
    </div>
  );
};

/**
 * Minimal refined line-art crest for the top of the invitation.
 */
export const MonogramCrest: React.FC<{ initials: string; className?: string }> = ({
  initials,
  className = '',
}) => (
  <div className={`inline-flex flex-col items-center ${className}`} aria-hidden="true">
    <svg viewBox="0 0 96 64" className="h-12 w-20 text-gold" fill="none">
      <path
        d="M48 4 C54 11, 66 13, 72 22 C76 28, 76 38, 72 44 C66 53, 54 55, 48 60 C42 55, 30 53, 24 44 C20 38, 20 28, 24 22 C30 13, 42 11, 48 4 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        fill="rgba(242, 220, 226, 0.42)"
      />
      <path
        d="M48 9 C53 15, 63 17, 67 24 C70 29, 70 37, 67 42 C63 49, 53 51, 48 55 C43 51, 33 49, 29 42 C26 37, 26 29, 29 24 C33 17, 43 15, 48 9 Z"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.85"
      />
      <text
        x="48"
        y="37"
        textAnchor="middle"
        fill="#403A38"
        style={{
          fontFamily: '"Playfair Display", Georgia, serif',
          fontSize: '16px',
          letterSpacing: '0.08em',
        }}
      >
        {initials}
      </text>
    </svg>
  </div>
);
