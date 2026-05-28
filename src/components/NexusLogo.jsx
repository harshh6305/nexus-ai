import React from 'react';

/**
 * Animated SVG logo for the sidebar header.
 */
export default function NexusLogo({ className = '' }) {
  return (
    <div className={`relative ${className}`}>
      {/* Outer glow ring */}
      <div className="absolute inset-0 rounded-full bg-[var(--accent)] opacity-20 blur-lg animate-pulse-ring" />
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full"
      >
        {/* Background circle */}
        <circle cx="24" cy="24" r="22" fill="url(#logoGrad)" />
        {/* Neural network nodes */}
        <circle cx="24" cy="14" r="3" fill="#fff" opacity="0.9" />
        <circle cx="15" cy="28" r="3" fill="#fff" opacity="0.9" />
        <circle cx="33" cy="28" r="3" fill="#fff" opacity="0.9" />
        <circle cx="24" cy="36" r="2.5" fill="#fff" opacity="0.6" />
        {/* Connections */}
        <line x1="24" y1="17" x2="15" y2="25" stroke="#fff" strokeWidth="1.5" opacity="0.5" />
        <line x1="24" y1="17" x2="33" y2="25" stroke="#fff" strokeWidth="1.5" opacity="0.5" />
        <line x1="15" y1="31" x2="33" y2="31" stroke="#fff" strokeWidth="1.5" opacity="0.4" />
        <line x1="15" y1="31" x2="24" y2="36" stroke="#fff" strokeWidth="1.2" opacity="0.3" />
        <line x1="33" y1="31" x2="24" y2="36" stroke="#fff" strokeWidth="1.2" opacity="0.3" />
        {/* Center dot */}
        <circle cx="24" cy="24" r="2" fill="#fff" />
        <line x1="24" y1="17" x2="24" y2="22" stroke="#fff" strokeWidth="1.5" opacity="0.6" />
        <line x1="15" y1="28" x2="22" y2="24" stroke="#fff" strokeWidth="1.5" opacity="0.6" />
        <line x1="33" y1="28" x2="26" y2="24" stroke="#fff" strokeWidth="1.5" opacity="0.6" />
        <defs>
          <linearGradient id="logoGrad" x1="4" y1="4" x2="44" y2="44">
            <stop stopColor="#a78bfa" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
