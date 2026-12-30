import React from 'react';

interface PlaqueHalfProps {
  side: 'left' | 'right';
  label: string;
  customSrc?: string;
}

/**
 * Soft sculpted blush quatrefoil medallion plaque matching the exact reference image:
 *  - Multi-lobed scalloped ogee silhouette that joins seamlessly into the center door molding
 *  - Thin raised double champagne / rose-gold rim with soft directional emboss shadow
 *  - Tonal embossed blush botanical sprigs curling along the top & bottom lobes
 *  - Crisp understated spaced serif "TAP TO OPEN" centered cleanly across the split seam
 */
export const PlaqueHalf: React.FC<PlaqueHalfProps> = ({ side, label, customSrc }) => {
  const isLeft = side === 'left';

  if (customSrc) {
    return (
      <div
        className={`pointer-events-none absolute top-1/2 -translate-y-1/2 h-[220px] w-[132px] overflow-hidden select-none ${
          isLeft ? 'right-0' : 'left-0'
        }`}
        aria-hidden="true"
      >
        <img
          src={customSrc}
          alt=""
          className="h-full w-[264px] max-w-none object-contain"
          style={{ marginLeft: isLeft ? '0' : '-132px' }}
          draggable={false}
        />
      </div>
    );
  }

  // Exact scalloped quatrefoil matching reference image (top cusp merges softly into twin center rail)
  const outerShape =
    'M150 4 C156 26, 174 28, 186 44 C202 42, 224 58, 228 76 C246 78, 258 96, 260 112 C272 120, 286 126, 294 130 C286 134, 272 140, 260 148 C258 164, 246 182, 228 184 C224 202, 202 218, 186 216 C174 232, 156 234, 150 256 C144 234, 126 232, 114 216 C98 218, 76 202, 72 184 C54 182, 42 164, 40 148 C28 140, 14 134, 6 130 C14 126, 28 120, 40 112 C42 96, 54 78, 72 76 C76 58, 98 42, 114 44 C126 28, 144 26, 150 4 Z';
  const innerShape =
    'M150 15 C155 34, 170 36, 181 51 C195 50, 215 64, 219 80 C235 82, 246 98, 248 113 C259 120, 271 126, 280 130 C271 134, 259 140, 248 147 C246 162, 235 178, 219 180 C215 196, 195 210, 181 209 C170 224, 155 226, 150 245 C145 226, 130 224, 119 209 C105 210, 85 196, 81 180 C65 178, 54 162, 52 147 C41 140, 29 134, 20 130 C29 126, 41 120, 52 113 C54 98, 65 82, 81 80 C85 64, 105 50, 119 51 C130 36, 145 34, 150 15 Z';

  return (
    <div
      className={`pointer-events-none absolute top-1/2 -translate-y-1/2 w-[min(156px,47%,27dvh)] sm:w-[min(168px,47%,29dvh)] aspect-[150/260] overflow-visible select-none ${
        isLeft ? 'right-0' : 'left-0'
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox={isLeft ? '-18 -16 168 292' : '150 -16 168 292'}
        preserveAspectRatio={isLeft ? 'xMaxYMid meet' : 'xMinYMid meet'}
        className="h-full w-full block"
        fill="none"
        style={{
          filter: isLeft
            ? 'drop-shadow(-4px 8px 14px rgba(74, 62, 52, 0.28))'
            : 'drop-shadow(4px 8px 14px rgba(74, 62, 52, 0.28))',
        }}
      >
        <defs>
          <clipPath id={`plaqueHalfClip-${side}`}>
            <rect x={isLeft ? '-22' : '150'} y="-22" width="172" height="304" />
          </clipPath>
          <linearGradient id={`plaqueBlushRef-${side}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FCEEF0" />
            <stop offset="52%" stopColor="#F6DEE2" />
            <stop offset="100%" stopColor="#EDD0D6" />
          </linearGradient>
          <linearGradient id={`plaqueRoseGold-${side}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F6E2D0" />
            <stop offset="40%" stopColor="#D5AE8F" />
            <stop offset="75%" stopColor="#B88B6A" />
            <stop offset="100%" stopColor="#EACBB2" />
          </linearGradient>
        </defs>

        <g clipPath={`url(#plaqueHalfClip-${side})`}>
          {/* Soft blush body with crisp raised rose-gold outer rim */}
          <path
            d={outerShape}
            fill={`url(#plaqueBlushRef-${side})`}
            stroke={`url(#plaqueRoseGold-${side})`}
            strokeWidth="4.2"
          />
          {/* Subtle inner raised double rim line */}
          <path
            d={innerShape}
            fill="none"
            stroke="#DFB89A"
            strokeWidth="1.25"
            strokeOpacity="0.88"
          />

          {/* Embossed tonal pink botanical leaf sprigs curving inside upper & lower lobes */}
          <g fill="#E6C2CA" stroke="#D1A6B0" strokeWidth="0.55" opacity="0.72">
            {/* Upper curving left sprig */}
            <path d="M142 66 C128 54, 112 52, 98 62 C110 64, 126 68, 142 66 Z" />
            <path d="M126 54 C118 44, 110 40, 102 42 C108 48, 116 54, 126 54 Z" />
            <path d="M114 66 C104 68, 96 74, 90 82 C100 78, 108 72, 114 66 Z" />
            <path d="M134 46 C130 38, 126 34, 122 34 C124 40, 128 45, 134 46 Z" />
            {/* Upper curving right sprig */}
            <path d="M158 66 C172 54, 188 52, 202 62 C190 64, 174 68, 158 66 Z" />
            <path d="M174 54 C182 44, 190 40, 198 42 C192 48, 184 54, 174 54 Z" />
            <path d="M186 66 C196 68, 204 74, 210 82 C200 78, 192 72, 186 66 Z" />
            <path d="M166 46 C170 38, 174 34, 178 34 C176 40, 172 45, 166 46 Z" />
            {/* Lower curving left sprig */}
            <path d="M142 194 C128 206, 112 208, 98 198 C110 196, 126 192, 142 194 Z" />
            <path d="M126 206 C118 216, 110 220, 102 218 C108 212, 116 206, 126 206 Z" />
            <path d="M114 194 C104 192, 96 186, 90 178 C100 182, 108 188, 114 194 Z" />
            <path d="M134 214 C130 222, 126 226, 122 226 C124 220, 128 215, 134 214 Z" />
            {/* Lower curving right sprig */}
            <path d="M158 194 C172 206, 188 208, 202 198 C190 196, 174 192, 158 194 Z" />
            <path d="M174 206 C182 216, 190 220, 198 218 C192 212, 184 206, 174 206 Z" />
            <path d="M186 194 C196 192, 204 186, 210 178 C200 182, 192 188, 186 194 Z" />
            <path d="M166 214 C170 222, 174 226, 178 226 C176 220, 172 215, 166 214 Z" />
          </g>

          {/* Subtle delicate center split seam line matching reference */}
          <line x1="150" y1="8" x2="150" y2="252" stroke="#C59C80" strokeWidth="1" strokeOpacity="0.55" />

          {/* Clean, refined engraved "TAP TO OPEN" across both halves */}
          <text
            x="150"
            y="134"
            textAnchor="middle"
            fill="#564944"
            style={{
              fontFamily: '"Cormorant Garamond", "Noto Serif Devanagari", Georgia, serif',
              fontSize: label.length > 14 ? '11.5px' : '15.5px',
              fontWeight: 500,
              letterSpacing: label.length > 14 ? '0.04em' : '0.2em',
            }}
          >
            {label}
          </text>
        </g>
      </svg>
    </div>
  );
};
