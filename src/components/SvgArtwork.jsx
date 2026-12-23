import React from 'react';

/**
 * Handcrafted romantic heart SVG
 */
export function HeartSvg({ className = 'w-6 h-6', color = '#EC5B89', filled = true }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      fill={filled ? color : 'none'}
      stroke={filled ? 'none' : color}
      strokeWidth="2.2"
      aria-hidden="true"
    >
      <path d="M16 27.6C16 27.6 4.2 19.7 4.2 11.4C4.2 7.5 7.3 4.4 11.1 4.4C13.4 4.4 15 5.6 16 7.2C17 5.6 18.6 4.4 20.9 4.4C24.7 4.4 27.8 7.5 27.8 11.4C27.8 19.7 16 27.6 16 27.6Z" />
    </svg>
  );
}

/**
 * Handcrafted 5-petal cherry blossom SVG
 */
export function BlossomSvg({
  className = 'w-12 h-12',
  petalColor = '#FFCADB',
  centerColor = '#F47296',
}) {
  return (
    <svg viewBox="0 0 80 80" className={className} aria-hidden="true">
      {[0, 72, 144, 216, 288].map((angle) => (
        <g key={angle} transform={`rotate(${angle} 40 40)`}>
          <path
            d="M40 38 C31 28 29 13 37 8 C39 11 41 11 43 8 C51 13 49 28 40 38 Z"
            fill={petalColor}
            stroke="#F99BB8"
            strokeWidth="1.2"
          />
        </g>
      ))}
      <circle cx="40" cy="40" r="8" fill={centerColor} />
      <circle cx="40" cy="40" r="4" fill="#FFE6A7" />
    </svg>
  );
}

/**
 * Single falling rose petal SVG
 */
export function PetalSvg({ className = 'w-5 h-5', color = '#F9A8C4' }) {
  return (
    <svg viewBox="0 0 24 28" className={className} aria-hidden="true">
      <path
        d="M12 2 C18 6 22 13 19 20 C16 25 9 26 5 21 C1 16 4 7 12 2 Z"
        fill={color}
        opacity="0.88"
      />
    </svg>
  );
}

/**
 * Cute original SVG Teddy Bear holding a pink heart, with waveable paw!
 */
export function CuteTeddySvg({ className = 'w-20 h-20', waving = false }) {
  return (
    <svg viewBox="0 0 120 128" className={className} aria-hidden="true">
      {/* Ears */}
      <circle cx="32" cy="30" r="15" fill="#D49B72" />
      <circle cx="32" cy="30" r="8.5" fill="#F8C8D8" />
      <circle cx="88" cy="30" r="15" fill="#D49B72" />
      <circle cx="88" cy="30" r="8.5" fill="#F8C8D8" />

      {/* Body */}
      <ellipse cx="60" cy="88" rx="28" ry="26" fill="#C98A5F" />
      <ellipse cx="60" cy="90" rx="18" ry="17" fill="#F6DEC9" />

      {/* Left Arm (waves when tapped!) */}
      <g
        style={{
          transformOrigin: '37px 76px',
          transform: waving ? 'rotate(-36deg) translateY(-4px)' : 'rotate(0deg)',
          transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
        }}
      >
        <ellipse cx="26" cy="82" rx="11" ry="16" transform="rotate(24 26 82)" fill="#D49B72" />
        <circle cx="22" cy="90" r="5" fill="#F8C8D8" opacity="0.7" />
      </g>

      {/* Right Arm */}
      <ellipse cx="94" cy="83" rx="11" ry="15" transform="rotate(-24 94 83)" fill="#D49B72" />

      {/* Feet */}
      <ellipse cx="42" cy="112" rx="12" ry="9" fill="#B97A50" />
      <ellipse cx="42" cy="112" rx="7" ry="5" fill="#F8C8D8" />
      <ellipse cx="78" cy="112" rx="12" ry="9" fill="#B97A50" />
      <ellipse cx="78" cy="112" rx="7" ry="5" fill="#F8C8D8" />

      {/* Head */}
      <circle cx="60" cy="48" r="27" fill="#D49B72" />
      {/* Snout */}
      <ellipse cx="60" cy="56" rx="13" ry="10" fill="#F9E7D6" />
      {/* Nose */}
      <ellipse cx="60" cy="52" rx="4.5" ry="3.2" fill="#5C1B33" />
      {/* Smile */}
      <path
        d="M55 58 Q60 63 65 58"
        fill="none"
        stroke="#5C1B33"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Eyes */}
      <circle cx="49" cy="44" r="3.4" fill="#3D1021" />
      <circle cx="48" cy="42.8" r="1.1" fill="#FFFFFF" />
      <circle cx="71" cy="44" r="3.4" fill="#3D1021" />
      <circle cx="70" cy="42.8" r="1.1" fill="#FFFFFF" />
      {/* Rosy Cheeks */}
      <ellipse cx="41" cy="53" rx="5" ry="3" fill="#F99BB8" opacity="0.75" />
      <ellipse cx="79" cy="53" rx="5" ry="3" fill="#F99BB8" opacity="0.75" />

      {/* Pink Heart Held in Front */}
      <path
        d="M60 102 C60 102 44 91 44 80 C44 74.5 48.2 70.5 53.3 70.5 C56.4 70.5 58.6 72.1 60 74.2 C61.4 72.1 63.6 70.5 66.7 70.5 C71.8 70.5 76 74.5 76 80 C76 91 60 102 60 102 Z"
        fill="#EC5B89"
        stroke="#FFF9FA"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/**
 * Romantic section divider with small heart & petals
 */
export function RibbonDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-4 opacity-80" aria-hidden="true">
      <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-rose-soft" />
      <HeartSvg className="w-4 h-4" color="#EC5B89" />
      <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-rose-soft" />
    </div>
  );
}
