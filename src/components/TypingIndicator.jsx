import React from 'react';

/**
 * Typing indicator shown while the AI is generating a response.
 * Three animated dots with staggered bouncing.
 */
export default function TypingIndicator() {
  return (
    <div className="flex gap-3 animate-fade-in-up">
      {/* Avatar */}
      <div className="flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center bg-gradient-to-br from-[var(--bg-tertiary)] to-[var(--bg-hover)] border border-white/10">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-[var(--accent-hover)]">
          <circle cx="12" cy="8" r="3" fill="currentColor" opacity="0.8" />
          <circle cx="6" cy="16" r="2.5" fill="currentColor" opacity="0.6" />
          <circle cx="18" cy="16" r="2.5" fill="currentColor" opacity="0.6" />
          <line x1="12" y1="11" x2="6" y2="14" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
          <line x1="12" y1="11" x2="18" y2="14" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />
        </svg>
      </div>

      {/* Bubble */}
      <div className="bg-[var(--bg-ai-bubble)] border border-white/[0.06] rounded-2xl rounded-tl-md px-5 py-4">
        <div className="text-[11px] font-semibold tracking-wide uppercase mb-2 text-[var(--accent-hover)]">
          NexusAI
        </div>
        <div className="flex items-center gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-2 h-2 rounded-full bg-[var(--accent)]"
              style={{
                animation: 'bounce 1.2s ease-in-out infinite',
                animationDelay: `${i * 0.15}s`,
              }}
            />
          ))}
        </div>
        <style>{`
          @keyframes bounce {
            0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
            30% { transform: translateY(-8px); opacity: 1; }
          }
        `}</style>
      </div>
    </div>
  );
}
