import React from 'react';

/**
 * Lauwerkrans in #FF6B00. 'side' = 'left' | 'right'.
 */
export default function Laurel({ side = 'left', height = 44, width = 32 }) {
  const transform = side === 'right' ? 'scale(-1,1) translate(-60,0)' : undefined;
  return (
    <svg
      viewBox="0 0 60 80"
      width={width}
      height={height}
      fill="none"
      className="svg-draw shrink-0"
      aria-hidden="true"
    >
      <g transform={transform}>
        <path
          d="M30 72 C 28 60, 22 54, 24 42"
          stroke="#FF6B00"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M24 60 C 18 58, 14 50, 18 42"
          stroke="#FF6B00"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M22 50 C 14 48, 12 38, 16 30"
          stroke="#FF6B00"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M20 40 C 12 38, 10 26, 14 18"
          stroke="#FF6B00"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M20 32 C 12 30, 10 18, 14 10"
          stroke="#FF6B00"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* blaadjes */}
        <path d="M26 58 C 20 58, 18 62, 20 66 C 23 65, 26 62, 26 58 Z" stroke="#FF6B00" strokeWidth="1.4" />
        <path d="M22 48 C 16 48, 14 52, 16 56 C 19 55, 22 52, 22 48 Z" stroke="#FF6B00" strokeWidth="1.4" />
        <path d="M20 38 C 14 38, 12 42, 14 46 C 17 45, 20 42, 20 38 Z" stroke="#FF6B00" strokeWidth="1.4" />
        <path d="M18 28 C 12 28, 10 32, 12 36 C 15 35, 18 32, 18 28 Z" stroke="#FF6B00" strokeWidth="1.4" />
        <path d="M18 18 C 12 18, 10 22, 12 26 C 15 25, 18 22, 18 18 Z" stroke="#FF6B00" strokeWidth="1.4" />
      </g>
    </svg>
  );
}
