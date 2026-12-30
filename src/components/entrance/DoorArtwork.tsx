import React from 'react';

interface DoorArtworkProps {
  side: 'left' | 'right';
  customSrc?: string;
}

/**
 * Sage double doors matching the exact heirloom reference image:
 *  - Soft matte sage green ground with warm blush sunlit bounce glow at the bottom
 *  - Full-height single scalloped Mughal arch molding in raised warm rose/champagne gold
 *    rising symmetrically into 3 crisp scalloped lobes at the top center seam
 *  - Twin narrow vertical center molding strip meeting cleanly around the blush plaque
 *  - Lush deeply embossed cream-sage botanical leaf branches sweeping across the upper corners,
 *    flanking the plaque, ascending the lower third, and tucked along the bottom threshold
 *
 * Replaceable via `entranceAssets.leftDoor` / `rightDoor`.
 */
export const DoorArtwork: React.FC<DoorArtworkProps> = ({ side, customSrc }) => {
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

  const isRight = side === 'right';

  return (
    <div
      className="relative h-full w-full overflow-hidden select-none pointer-events-none"
      style={{
        background: isRight
          ? 'linear-gradient(100deg, #C7CCA9 0%, #C2C7A8 42%, #BCC2A2 85%, #B4BAA0 100%)'
          : 'linear-gradient(260deg, #C7CCA9 0%, #C2C7A8 42%, #BCC2A2 85%, #B4BAA0 100%)',
      }}
      aria-hidden="true"
    >
      {/* Subtle soft matte plaster texture */}
      <div
        className="absolute inset-0 opacity-22"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255,252,244,0.5) 0.7px, transparent 0.7px), radial-gradient(rgba(74,68,56,0.12) 0.6px, transparent 0.6px)',
          backgroundSize: '18px 18px',
          backgroundPosition: '0 0, 9px 9px',
        }}
      />

      <svg
        viewBox="0 0 270 960"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        style={isRight ? { transform: 'scaleX(-1)' } : undefined}
        fill="none"
      >
        <defs>
          {/* Warm raised champagne / rose-gold molding matching reference */}
          <linearGradient id={`archGold-${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5E2D0" />
            <stop offset="35%" stopColor="#D7B293" />
            <stop offset="70%" stopColor="#BA8F6F" />
            <stop offset="100%" stopColor="#E6C9B0" />
          </linearGradient>

          {/* Embossed plaster cream-sage leaf */}
          <linearGradient id={`plasterLeaf-${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F4F2E6" />
            <stop offset="48%" stopColor="#D7D9BE" />
            <stop offset="100%" stopColor="#A9AE8D" />
          </linearGradient>

          {/* Secondary shaded deeper leaf */}
          <linearGradient id={`plasterLeafDeep-${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E7E7D5" />
            <stop offset="55%" stopColor="#C9CCAF" />
            <stop offset="100%" stopColor="#9DA382" />
          </linearGradient>

          {/* Soft sunlit blush bottom wash matching reference screenshot */}
          <linearGradient id={`blushFloor-${side}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F8E9ED" stopOpacity="0" />
            <stop offset="55%" stopColor="#F6E2E7" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#FBEFF2" stopOpacity="0.92" />
          </linearGradient>

          {/* Directional 3D sculpted emboss drop shadow */}
          <filter id={`plasterEmboss-${side}`} x="-20%" y="-20%" width="145%" height="145%">
            <feDropShadow dx="2.6" dy="4.2" stdDeviation="2.6" floodColor="#5B5E47" floodOpacity="0.46" />
            <feDropShadow dx="-1.2" dy="-1.4" stdDeviation="1.3" floodColor="#FAF7EE" floodOpacity="0.72" />
          </filter>

          <filter id={`moldingRelief-${side}`} x="-12%" y="-12%" width="128%" height="128%">
            <feDropShadow dx="2.2" dy="2.8" stdDeviation="2.2" floodColor="#595B44" floodOpacity="0.42" />
            <feDropShadow dx="-1.1" dy="-1.1" stdDeviation="1" floodColor="#FFF8F0" floodOpacity="0.65" />
          </filter>

          {/* Tapered botanical olive/laurel leaf shape */}
          <g id={`leafL-${side}`}>
            <path
              d="M0 0 C-11 -9, -18 -24, -7 -40 C5 -24, 9 -9, 0 0 Z"
              fill={`url(#plasterLeaf-${side})`}
            />
            <path d="M0 -2 L-4 -34" stroke="#B6BA9B" strokeWidth="1" strokeOpacity="0.72" />
          </g>
          <g id={`leafS-${side}`}>
            <path
              d="M0 0 C-8 -6, -12 -17, -5 -28 C4 -17, 6 -6, 0 0 Z"
              fill={`url(#plasterLeafDeep-${side})`}
            />
            <path d="M0 -1 L-3 -23" stroke="#AEB293" strokeWidth="0.85" strokeOpacity="0.65" />
          </g>
        </defs>

        {/* Soft top-lit subtle vignette */}
        <rect x="0" y="0" width="270" height="960" fill="rgba(255,250,242,0.08)" />

        {/* === SINGLE FULL-HEIGHT SCALLOPED MUGHAL ARCH MOLDING (3 lush lobes at top!) === */}
        <g filter={`url(#moldingRelief-${side})`}>
          {/* Outer raised rose-gold / champagne frame */}
          <path
            d="M 10 960 L 10 218 C 12 186, 30 166, 62 162 C 56 122, 82 88, 126 84 C 128 46, 154 20, 196 14 C 222 10, 244 8, 260 6"
            fill="none"
            stroke={`url(#archGold-${side})`}
            strokeWidth="5.8"
            strokeLinecap="round"
          />
          {/* Dark subtle outer bevel carve line for real 3D raised molding */}
          <path
            d="M 10 960 L 10 218 C 12 186, 30 166, 62 162 C 56 122, 82 88, 126 84 C 128 46, 154 20, 196 14 C 222 10, 244 8, 260 6"
            fill="none"
            stroke="#8B6F56"
            strokeWidth="1.2"
            strokeOpacity="0.38"
          />
          {/* Bright inner raised highlight bead */}
          <path
            d="M 18 960 L 18 224 C 20 194, 38 176, 68 172 C 64 132, 88 98, 132 94 C 136 58, 160 32, 198 25 C 222 21, 244 19, 256 18"
            fill="none"
            stroke="#E8C9AF"
            strokeWidth="1.8"
            strokeOpacity="0.9"
          />
          <path
            d="M 16 960 L 16 222 C 18 192, 36 174, 66 170 C 62 130, 86 96, 130 92 C 134 56, 158 30, 196 23 C 220 19, 242 17, 256 16"
            fill="none"
            stroke="#FAF1E8"
            strokeWidth="0.9"
            strokeOpacity="0.7"
          />
        </g>

        {/* === CENTER VERTICAL TWIN ROSE-GOLD STILE === */}
        <g filter={`url(#moldingRelief-${side})`}>
          <rect x="255" y="0" width="6.5" height="960" fill={`url(#archGold-${side})`} />
          <rect x="261.5" y="0" width="4.5" height="960" fill="#F8E9ED" opacity="0.78" />
          <rect x="266" y="0" width="3" height="960" fill="#BA9374" opacity="0.88" />
          <line x1="255" y1="0" x2="255" y2="960" stroke="#8C6E54" strokeWidth="0.9" strokeOpacity="0.45" />
          <line x1="269.2" y1="0" x2="269.2" y2="960" stroke="#7E6048" strokeWidth="1" strokeOpacity="0.55" />
        </g>

        {/* === LUSH EMBOSSED BOTANICAL PLASTER BRANCHES (matching exact reference flow!) === */}

        {/* 1. Top-outer corner spilling leafy spray (outside the arch cusp) */}
        <g filter={`url(#plasterEmboss-${side})`}>
          <path d="M 6 6 C 34 32, 62 56, 86 86" stroke="#B7BB9B" strokeWidth="2.6" strokeLinecap="round" />
          <use href={`#leafL-${side}`} transform="translate(26 24) rotate(8) scale(0.95)" />
          <use href={`#leafS-${side}`} transform="translate(30 28) rotate(82) scale(0.95)" />
          <use href={`#leafL-${side}`} transform="translate(54 50) rotate(14) scale(0.92)" />
          <use href={`#leafS-${side}`} transform="translate(56 54) rotate(94) scale(0.9)" />
          <use href={`#leafS-${side}`} transform="translate(82 82) rotate(48) scale(0.85)" />
          <use href={`#leafS-${side}`} transform="translate(8 64) rotate(18) scale(0.82)" />
          <use href={`#leafS-${side}`} transform="translate(18 82) rotate(48) scale(0.76)" />
        </g>

        {/* 2. Prominent sweeping upper branch arcing gracefully inside the scalloped arch */}
        <g filter={`url(#plasterEmboss-${side})`}>
          <path
            d="M 30 226 C 66 196, 108 164, 158 142 C 184 130, 206 122, 226 118"
            stroke="#B4B898"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <use href={`#leafL-${side}`} transform="translate(54 206) rotate(-18) scale(1.12)" />
          <use href={`#leafL-${side}`} transform="translate(58 202) rotate(78) scale(1.04)" />
          <use href={`#leafL-${side}`} transform="translate(92 178) rotate(-8) scale(1.18)" />
          <use href={`#leafL-${side}`} transform="translate(98 174) rotate(88) scale(1.08)" />
          <use href={`#leafL-${side}`} transform="translate(134 154) rotate(8) scale(1.12)" />
          <use href={`#leafL-${side}`} transform="translate(138 150) rotate(102) scale(1.0)" />
          <use href={`#leafS-${side}`} transform="translate(174 136) rotate(22) scale(1.1)" />
          <use href={`#leafS-${side}`} transform="translate(178 134) rotate(112) scale(0.95)" />
          <use href={`#leafS-${side}`} transform="translate(216 120) rotate(68) scale(0.92)" />
          {/* Secondary upper twig curving gently downward */}
          <path d="M 96 184 C 122 198, 146 212, 168 228" stroke="#B6BA9B" strokeWidth="2.2" strokeLinecap="round" />
          <use href={`#leafS-${side}`} transform="translate(124 200) rotate(134) scale(0.92)" />
          <use href={`#leafS-${side}`} transform="translate(148 214) rotate(48) scale(0.86)" />
          <use href={`#leafS-${side}`} transform="translate(166 226) rotate(108) scale(0.8)" />
          {/* Tiny embossed berries */}
          <circle cx="66" cy="186" r="4.5" fill="#F0EEE2" />
          <circle cx="76" cy="192" r="3.4" fill="#E3E2D0" />
        </g>

        {/* 3. Delicate leafy sprig rising along the outer-mid rail beside the plaque */}
        <g filter={`url(#plasterEmboss-${side})`}>
          <path
            d="M 8 446 C 32 422, 54 398, 76 376"
            stroke="#B4B898"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <use href={`#leafL-${side}`} transform="translate(24 432) rotate(-14) scale(0.88)" />
          <use href={`#leafS-${side}`} transform="translate(28 428) rotate(80) scale(0.84)" />
          <use href={`#leafL-${side}`} transform="translate(48 406) rotate(-4) scale(0.9)" />
          <use href={`#leafS-${side}`} transform="translate(52 402) rotate(90) scale(0.84)" />
          <use href={`#leafS-${side}`} transform="translate(72 380) rotate(40) scale(0.8)" />
          <circle cx="38" cy="404" r="3.8" fill="#EFECE0" />
          <circle cx="46" cy="396" r="3" fill="#E2E1CE" />
        </g>

        {/* 4. Rich sweeping ascending branch framing the lower half */}
        <g filter={`url(#plasterEmboss-${side})`}>
          <path
            d="M 24 854 C 46 776, 68 708, 96 640 C 106 614, 114 590, 120 570"
            stroke="#B4B898"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <use href={`#leafL-${side}`} transform="translate(36 812) rotate(-32) scale(1.18)" />
          <use href={`#leafL-${side}`} transform="translate(40 808) rotate(68) scale(1.1)" />
          <use href={`#leafL-${side}`} transform="translate(54 756) rotate(-26) scale(1.2)" />
          <use href={`#leafL-${side}`} transform="translate(58 752) rotate(72) scale(1.1)" />
          <use href={`#leafL-${side}`} transform="translate(72 700) rotate(-18) scale(1.15)" />
          <use href={`#leafL-${side}`} transform="translate(76 696) rotate(80) scale(1.04)" />
          <use href={`#leafL-${side}`} transform="translate(94 646) rotate(-12) scale(1.08)" />
          <use href={`#leafS-${side}`} transform="translate(98 642) rotate(86) scale(0.98)" />
          <use href={`#leafS-${side}`} transform="translate(116 582) rotate(22) scale(0.95)" />

          {/* Side sprig curving inward toward center */}
          <path
            d="M 62 728 C 106 700, 146 672, 184 640"
            stroke="#B6BA9B"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <use href={`#leafL-${side}`} transform="translate(102 702) rotate(12) scale(0.96)" />
          <use href={`#leafS-${side}`} transform="translate(108 698) rotate(108) scale(0.9)" />
          <use href={`#leafL-${side}`} transform="translate(142 676) rotate(20) scale(0.92)" />
          <use href={`#leafS-${side}`} transform="translate(146 672) rotate(116) scale(0.86)" />
          <use href={`#leafS-${side}`} transform="translate(178 646) rotate(56) scale(0.8)" />
        </g>

        {/* 5. Lush bottom corner embossed branch cluster */}
        <g filter={`url(#plasterEmboss-${side})`}>
          <path
            d="M 4 940 C 52 912, 102 882, 152 848 C 176 832, 198 814, 218 796"
            stroke="#B4B898"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <use href={`#leafL-${side}`} transform="translate(46 916) rotate(-8) scale(1.15)" />
          <use href={`#leafL-${side}`} transform="translate(90 888) rotate(-2) scale(1.18)" />
          <use href={`#leafS-${side}`} transform="translate(94 886) rotate(94) scale(1.06)" />
          <use href={`#leafL-${side}`} transform="translate(136 858) rotate(8) scale(1.1)" />
          <use href={`#leafS-${side}`} transform="translate(140 854) rotate(102) scale(0.98)" />
          <use href={`#leafS-${side}`} transform="translate(182 826) rotate(18) scale(1.0)" />
          <use href={`#leafS-${side}`} transform="translate(212 802) rotate(52) scale(0.9)" />
          {/* Delicate embossed berry buds */}
          <circle cx="118" cy="898" r="5" fill="#F2EFE4" />
          <circle cx="128" cy="890" r="3.8" fill="#E6E4D2" />
          <circle cx="136" cy="902" r="3.4" fill="#F3E5E9" />
          <circle cx="164" cy="868" r="4.2" fill="#F2EFE4" />
        </g>

        {/* Soft warm blush sunlit glow rising along bottom edge (exact match to reference!) */}
        <rect x="0" y="760" width="270" height="200" fill={`url(#blushFloor-${side})`} />
      </svg>

      {/* Soft recessed vertical door frame bevel */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          boxShadow: isRight
            ? 'inset -10px 0 22px -14px rgba(64,58,48,0.28), inset 0 18px 28px -18px rgba(64,58,48,0.2)'
            : 'inset 10px 0 22px -14px rgba(64,58,48,0.28), inset 0 18px 28px -18px rgba(64,58,48,0.2)',
        }}
      />
    </div>
  );
};
