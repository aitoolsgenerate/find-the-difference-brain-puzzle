import React from 'react';

export const LogoEmblem: React.FC<{size?: number; className?: string}> = ({
  size = 64,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 120 120"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="logoBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#4B8BFF" />
        <stop offset="100%" stopColor="#1D4ED8" />
      </linearGradient>
      <linearGradient id="logoLens" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FEF9C3" />
        <stop offset="100%" stopColor="#BAE6FD" />
      </linearGradient>
    </defs>
    <rect x="4" y="4" width="112" height="112" rx="28" fill="url(#logoBg)" stroke="#1E3A8A" strokeWidth="4" />
    {/* Split cards */}
    <rect x="16" y="28" width="40" height="58" rx="8" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="3.5" />
    <rect x="64" y="28" width="40" height="58" rx="8" fill="#FFFFFF" stroke="#1E3A8A" strokeWidth="3.5" />
    <circle cx="36" cy="50" r="10.5" fill="#22C55E" />
    <rect x="26" y="65" width="20" height="11" rx="4" fill="#F59E0B" />
    <circle cx="84" cy="50" r="10.5" fill="#F43F5E" />
    <rect x="74" y="65" width="20" height="11" rx="4" fill="#38BDF8" />
    {/* Magnifying glass */}
    <path d="M73 72 L91 90" stroke="#F59E0B" strokeWidth="11" strokeLinecap="round" />
    <path d="M73 72 L91 90" stroke="#FEF08A" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
    <circle cx="60" cy="59" r="19" fill="url(#logoLens)" stroke="#FBBF24" strokeWidth="6" />
    <path
      d="M52 59 L57.5 64.5 L68.5 53.5"
      fill="none"
      stroke="#16A34A"
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
