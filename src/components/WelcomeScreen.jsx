import React from 'react';
import { Sparkles, Code, Image, Mic } from 'lucide-react';
import NexusLogo from './NexusLogo';

const SUGGESTIONS = [
  {
    icon: <Code size={18} />,
    title: 'Write Code',
    prompt: 'Write a Python function that implements binary search on a sorted array.',
  },
  {
    icon: <Sparkles size={18} />,
    title: 'Explain Concept',
    prompt: 'Explain how transformers work in machine learning, step by step.',
  },
  {
    icon: <Image size={18} />,
    title: 'Generate Image',
    prompt: 'Generate an image of a futuristic city skyline at sunset with neon lights.',
  },
  {
    icon: <Mic size={18} />,
    title: 'Voice Mode',
    prompt: 'Try pressing the mic button to use voice input!',
  },
];

/**
 * Welcome screen shown when no messages exist.
 * Displays branding and quick-start suggestion cards.
 */
export default function WelcomeScreen({ onSuggestionClick }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-8 sm:py-12 animate-fade-in-up">
      <div className="glass flex flex-col items-center justify-center p-6 sm:p-10 rounded-3xl max-w-2xl w-full text-center relative overflow-hidden">
        {/* Logo & Branding */}
        <NexusLogo className="w-12 h-12 sm:w-16 sm:h-16 mb-4 sm:mb-6 animate-float" />
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-3 sm:mb-4 tracking-tighter">
          Welcome to NexusAI
        </h2>
        <p className="text-[var(--text-secondary)] text-sm sm:text-base max-w-md mb-8 sm:mb-10 leading-relaxed font-light">
          Your intelligent assistant for code, creativity, and conversation.
          Type a message, use voice input, or try a suggestion below.
        </p>

      {/* Suggestion Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-lg">
        {SUGGESTIONS.map((s, i) => (
          <button
            key={i}
            id={`suggestion-${i}`}
            onClick={() => onSuggestionClick(s.prompt)}
            className="group flex items-start gap-3 p-4 rounded-xl bg-[var(--bg-secondary)] border border-white/[0.06] hover:border-[var(--accent)]/30 hover:bg-[var(--bg-tertiary)] transition-all duration-300 text-left cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
          >
            <div className="p-2 rounded-lg bg-[var(--accent)]/10 text-[var(--accent)] group-hover:bg-[var(--accent)]/20 transition-colors duration-300">
              {s.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-[var(--text-primary)] mb-0.5">{s.title}</p>
              <p className="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed">{s.prompt}</p>
            </div>
          </button>
        ))}
      </div>
      </div>
    </div>
  );
}
