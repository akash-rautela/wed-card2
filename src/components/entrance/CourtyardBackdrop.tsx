import React from 'react';

interface CourtyardBackdropProps {
  customSrc?: string;
}

/**
 * Dreamy pastel heritage courtyard backdrop revealed behind the parting blush curtains,
 * featuring classical balustrade, tiered lotus fountain, blush rose urns, and cypress topiaries.
 * Pure lightweight layered SVG so entrance assets stay far under 1 MB.
 */
export const CourtyardBackdrop: React.FC<CourtyardBackdropProps> = ({ customSrc }) => {
  if (customSrc) {
    const jpgFallback = customSrc.endsWith('.webp')
      ? customSrc.replace(/\.webp$/, '.jpg')
      : undefined;

    return (
      <div className="absolute inset-0 overflow-hidden select-none pointer-events-none bg-[#FAE3DE]" aria-hidden="true">
        <picture className="block h-full w-full">
          {customSrc.endsWith('.webp') && <source srcSet={customSrc} type="image/webp" />}
          <img
            src={jpgFallback ?? customSrc}
            alt=""
            className="h-full w-full object-fill select-none"
            draggable={false}
          />
        </picture>
      </div>
    );
  }

  return (
    <div
      className="absolute inset-0 overflow-hidden select-none pointer-events-none"
      aria-hidden="true"
      style={{
        background:
          'linear-gradient(180deg, #F9ECEF 0%, #FAF3EC 42%, #F5E6EA 76%, #EFE0D8 100%)',
      }}
    >
      {/* Subtle sunlit arched halo behind the couple names */}
      <div
        className="absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 h-[62%] w-[92%] rounded-t-full"
        style={{
          background:
            'radial-gradient(ellipse at 50% 45%, rgba(255, 253, 248, 0.85) 0%, rgba(250, 240, 236, 0.35) 62%, transparent 100%)',
        }}
      />

      {/* Fine scalloped ghost arch framing the revealed sanctuary */}
      <svg
        viewBox="0 0 420 760"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full opacity-55"
        fill="none"
      >
        <path
          d="M28 760 L28 154 C64 154 78 122 108 106 C140 90 176 88 210 56 C244 88 280 90 312 106 C342 122 356 154 392 154 L392 760"
          stroke="#C9AA79"
          strokeWidth="1.2"
        />
        <path
          d="M38 760 L38 164 C70 164 84 134 112 119 C142 103 176 102 210 72 C244 102 278 103 308 119 C336 134 350 164 382 164 L382 760"
          stroke="#C9AA79"
          strokeWidth="0.7"
          strokeOpacity="0.6"
        />
      </svg>

      {/* Bottom garden balustrade, tiered fountain, blush rose urns & slender cypress silhouettes */}
      <svg
        viewBox="0 0 540 280"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-0 w-full h-[32%] sm:h-[34%]"
        fill="none"
      >
        <defs>
          <linearGradient id="cyprGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7C8767" />
            <stop offset="50%" stopColor="#9DA887" />
            <stop offset="100%" stopColor="#6D7759" />
          </linearGradient>
          <linearGradient id="stoneGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FAF4EE" />
            <stop offset="100%" stopColor="#DFCFC4" />
          </linearGradient>
          <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E6EFEF" />
            <stop offset="100%" stopColor="#C8D6D4" />
          </linearGradient>
        </defs>

        {/* Soft distant mist behind garden */}
        <ellipse cx="270" cy="185" rx="280" ry="70" fill="#F4E7E0" opacity="0.6" />

        {/* Slender cypress trees (left pair & right pair) */}
        <path d="M56 205 C42 150, 44 76, 56 30 C68 76, 70 150, 56 205 Z" fill="url(#cyprGrad)" opacity="0.88" />
        <path d="M98 205 C88 158, 90 100, 98 62 C106 100, 108 158, 98 205 Z" fill="url(#cyprGrad)" opacity="0.72" />
        <path d="M484 205 C472 150, 474 76, 484 30 C496 76, 498 150, 484 205 Z" fill="url(#cyprGrad)" opacity="0.88" />
        <path d="M442 205 C432 158, 434 100, 442 62 C450 100, 452 158, 442 205 Z" fill="url(#cyprGrad)" opacity="0.72" />

        {/* Classical terrace balustrade wall */}
        <rect x="0" y="196" width="540" height="10" fill="url(#stoneGrad)" stroke="#D4BFB2" strokeWidth="0.6" />
        <rect x="0" y="236" width="540" height="44" fill="#EFE2DA" />
        {Array.from({ length: 18 }).map((_, i) => {
          const x = 14 + i * 30;
          return (
            <path
              key={i}
              d={`M${x} 206 C${x + 2} 214, ${x - 2} 226, ${x} 236 L${x + 8} 236 C${x + 10} 226, ${x + 6} 214, ${x + 8} 206 Z`}
              fill="url(#stoneGrad)"
            />
          );
        })}

        {/* Soft manicured topiary spheres */}
        <circle cx="152" cy="224" r="18" fill="#A6B190" opacity="0.85" />
        <circle cx="388" cy="224" r="18" fill="#A6B190" opacity="0.85" />
        <circle cx="184" cy="232" r="13" fill="#B6C0A0" opacity="0.8" />
        <circle cx="356" cy="232" r="13" fill="#B6C0A0" opacity="0.8" />

        {/* Pedestal urns with blush garden roses */}
        {[122, 418].map((cx) => (
          <g key={cx}>
            <rect x={cx - 18} y="168" width="36" height="80" fill="url(#stoneGrad)" stroke="#D9C6B9" strokeWidth="0.8" />
            <rect x={cx - 22} y="164" width="44" height="6" fill="#FAF5F0" />
            <path
              d={`M${cx - 18} 138 C${cx - 18} 156, ${cx - 8} 162, ${cx} 164 C${cx + 8} 162, ${cx + 18} 156, ${cx + 18} 138 Z`}
              fill="url(#stoneGrad)"
              stroke="#C9AA79"
              strokeWidth="0.8"
            />
            {/* Blush rose bouquet cluster */}
            <ellipse cx={cx} cy="132" rx="28" ry="18" fill="#A9B393" opacity="0.8" />
            <circle cx={cx - 14} cy="128" r="9" fill="#F2DCE2" />
            <circle cx={cx + 12} cy="126" r="10" fill="#EFCFD8" />
            <circle cx={cx} cy="120" r="11" fill="#F8E9ED" />
            <circle cx={cx - 5} cy="131" r="7" fill="#E8C2CC" />
            <circle cx={cx + 18} cy="135" r="6" fill="#F7E4EA" />
            <circle cx={cx - 20} cy="136" r="6" fill="#F7E4EA" />
          </g>
        ))}

        {/* Tiered marble courtyard fountain at exact center */}
        <g>
          {/* Outer shallow basin */}
          <ellipse cx="270" cy="244" rx="88" ry="16" fill="url(#stoneGrad)" stroke="#D4BFB2" strokeWidth="1" />
          <ellipse cx="270" cy="241" rx="76" ry="11" fill="url(#waterGrad)" />
          {/* Pedestal column */}
          <rect x="260" y="198" width="20" height="44" fill="url(#stoneGrad)" />
          {/* Middle tier bowl */}
          <path d="M236 196 C244 206, 296 206, 304 196 Z" fill="url(#stoneGrad)" stroke="#D4BFB2" strokeWidth="0.8" />
          <ellipse cx="270" cy="196" rx="34" ry="6" fill="#E6EFEF" />
          {/* Upper tier stem & bowl */}
          <rect x="265" y="170" width="10" height="26" fill="url(#stoneGrad)" />
          <path d="M250 168 C255 175, 285 175, 290 168 Z" fill="url(#stoneGrad)" />
          {/* Delicate arched water shimmer lines */}
          <path d="M270 168 Q270 152 270 144" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.85" strokeLinecap="round" />
          <path d="M270 156 Q256 168 252 195" stroke="#FFFFFF" strokeWidth="1" opacity="0.65" fill="none" />
          <path d="M270 156 Q284 168 288 195" stroke="#FFFFFF" strokeWidth="1" opacity="0.65" fill="none" />
          <path d="M238 196 Q226 214 222 239" stroke="#FFFFFF" strokeWidth="1" opacity="0.55" fill="none" />
          <path d="M302 196 Q314 214 318 239" stroke="#FFFFFF" strokeWidth="1" opacity="0.55" fill="none" />
        </g>

        {/* Corner foreground blush floral accents */}
        <circle cx="24" cy="264" r="22" fill="#F2DCE2" opacity="0.72" />
        <circle cx="48" cy="270" r="16" fill="#F8E9ED" opacity="0.82" />
        <circle cx="516" cy="264" r="22" fill="#F2DCE2" opacity="0.72" />
        <circle cx="492" cy="270" r="16" fill="#F8E9ED" opacity="0.82" />
      </svg>
    </div>
  );
};
