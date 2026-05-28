import React from 'react';
import { Bot, User } from 'lucide-react';
import MarkdownRenderer from './MarkdownRenderer';

/**
 * Renders a single chat message bubble.
 * Supports user and assistant roles with distinct styling.
 */
export default function ChatMessage({ message, index }) {
  const isUser = message.role === 'user';

  return (
    <div
      className={`flex gap-3 animate-fade-in-up ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
      style={{ animationDelay: `${Math.min(index * 0.05, 0.3)}s` }}
    >
      {/* Avatar */}
      <div
        className={`flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center mt-1 ${
          isUser
            ? 'bg-white text-black'
            : 'bg-gradient-to-br from-[var(--bg-tertiary)] to-[var(--bg-hover)] border border-white/10'
        }`}
      >
        {isUser ? <User size={16} /> : <Bot size={16} className="text-[var(--accent-hover)]" />}
      </div>

      {/* Bubble */}
      <div
        className={`relative max-w-[95%] min-w-[60px] px-4 py-3 ${
          isUser
            ? 'bg-[var(--bg-user-bubble)] backdrop-blur-md border border-white/10 text-white rounded-2xl rounded-tr-sm'
            : 'glass rounded-2xl rounded-tl-sm'
        }`}
      >
        {/* Role label */}
        <div className={`text-[11px] font-semibold tracking-wide uppercase mb-1.5 ${
          isUser ? 'text-white/60' : 'text-[var(--text-secondary)]'
        }`}>
          {isUser ? 'You' : 'NexusAI'}
        </div>

        {/* Content */}
        {isUser ? (
          <p className="text-[0.9375rem] leading-relaxed whitespace-pre-wrap">{message.content}</p>
        ) : (
          <MarkdownRenderer content={message.content} />
        )}

        {/* Image attachment */}
        {message.imageUrl && (
          <div className="mt-3">
            <div className="relative group rounded-xl overflow-hidden border border-white/10">
              <img
                src={message.imageUrl}
                alt="AI generated content"
                className="w-full max-h-[400px] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        )}

        {/* Timestamp */}
        {message.timestamp && (
          <div className={`text-[10px] mt-2 ${isUser ? 'text-white/40' : 'text-[var(--text-muted)]'}`}>
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
        )}
      </div>
    </div>
  );
}
