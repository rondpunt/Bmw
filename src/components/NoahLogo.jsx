import React from 'react';

/**
 * Noah logo: donkere gradient cirkel met witte golvende vormen.
 * Props: size (px), withGlow (bool), pulse (bool)
 */
export default function NoahLogo({ size = 120, withGlow = true, pulse = true, className = '' }) {
  const ringThickness = Math.max(3, Math.round(size / 30));
  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      {withGlow && (
        <div
          className={`absolute inset-0 rounded-full ${pulse ? 'animate-glowPulse' : ''}`}
          style={{
            boxShadow: '0 0 0 0 rgba(255,107,0,0.45)',
            border: `${ringThickness}px solid rgba(255,107,0,0.40)`,
            borderRadius: '9999px'
          }}
        />
      )}
      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        className="relative"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="noahGradient" cx="50%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#CC5500" />
            <stop offset="55%" stopColor="#3D1F0A" />
            <stop offset="100%" stopColor="#1A1A1A" />
          </radialGradient>
          <linearGradient id="noahWave" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#FFD4A8" stopOpacity="0.75" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="58" fill="url(#noahGradient)" />
        {/* golf 1 */}
        <path
          d="M20 72 C 38 58, 52 86, 70 70 C 86 56, 98 80, 104 72"
          stroke="url(#noahWave)"
          strokeWidth="3.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* golf 2 */}
        <path
          d="M22 56 C 38 44, 54 64, 70 52 C 84 42, 98 60, 102 54"
          stroke="#FFFFFF"
          strokeOpacity="0.55"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        {/* subtiel highlight */}
        <ellipse cx="45" cy="38" rx="14" ry="6" fill="#FFFFFF" fillOpacity="0.08" />
      </svg>
    </div>
  );
}
