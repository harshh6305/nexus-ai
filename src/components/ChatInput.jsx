import React, { useRef, useEffect, useCallback } from 'react';
import { Send, Mic, MicOff, Square } from 'lucide-react';
import { useVoiceRecognition } from '../hooks/useVoiceRecognition';

/**
 * Chat input area with text field, send button, and voice recognition.
 *
 * @param {Object} props
 * @param {string} props.value - Current input text
 * @param {function} props.onChange - Input change handler
 * @param {function} props.onSend - Send message handler
 * @param {boolean} props.isLoading - Whether the AI is processing
 * @param {function} props.onStopGeneration - Cancel current AI generation
 */
export default function ChatInput({ value, onChange, onSend, isLoading, onStopGeneration }) {
  const textareaRef = useRef(null);

  // Auto-send when voice recognition produces a result
  const handleVoiceResult = useCallback((transcript) => {
    onChange(transcript);
    // Use a micro-delay so the state updates before we send
    setTimeout(() => {
      onSend(transcript);
    }, 100);
  }, [onChange, onSend]);

  const handleVoiceError = useCallback((error) => {
    console.warn('Voice recognition error:', error);
  }, []);

  const { isListening, isSupported, toggleListening } = useVoiceRecognition({
    onResult: handleVoiceResult,
    onError: handleVoiceError,
  });

  // Auto-resize textarea
  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;
    textarea.style.height = 'auto';
    textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
  }, [value]);

  // Focus on mount
  useEffect(() => {
    textareaRef.current?.focus();
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (value.trim() && !isLoading) {
        onSend();
      }
    }
  };

  const canSend = value.trim().length > 0 && !isLoading;

  return (
    <div className="relative">
      {/* Gradient border effect */}
      <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-[var(--accent)]/30 via-transparent to-[var(--accent)]/30 opacity-0 focus-within:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ zIndex: 0 }} />

      <div className="relative glass rounded-full border border-white/[0.08] transition-all duration-300 focus-within:border-white/[0.2] focus-within:glow-accent px-2 py-1">
        <div className="flex items-end gap-2 p-3">
          {/* Textarea */}
          <textarea
            ref={textareaRef}
            id="chat-input"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isListening ? '🎙️ Listening...' : 'Ask NexusAI anything...'}
            rows={1}
            className="flex-1 bg-transparent text-[var(--text-primary)] text-[0.9375rem] placeholder:text-[var(--text-muted)] resize-none outline-none min-h-[24px] max-h-[200px] py-1.5 px-2 leading-relaxed"
            disabled={isListening}
          />

          <div className="flex items-center gap-1.5 pb-0.5">
            {/* Voice button */}
            {isSupported && (
              <button
                id="mic-button"
                onClick={toggleListening}
                disabled={isLoading}
                className={`relative p-2.5 rounded-xl transition-all duration-300 cursor-pointer ${
                  isListening
                    ? 'bg-[var(--danger)]/20 text-[var(--danger)] hover:bg-[var(--danger)]/30'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-white/5'
                } disabled:opacity-30 disabled:cursor-not-allowed`}
                aria-label={isListening ? 'Stop listening' : 'Start voice input'}
                title={isListening ? 'Stop listening' : 'Voice input'}
              >
                {isListening && (
                  <span className="absolute inset-0 rounded-xl border-2 border-[var(--danger)] animate-pulse-ring" />
                )}
                {isListening ? <MicOff size={18} /> : <Mic size={18} />}
              </button>
            )}

            {/* Send / Stop button */}
            {isLoading ? (
              <button
                id="stop-button"
                onClick={onStopGeneration}
                className="p-3 rounded-full bg-[var(--danger)]/15 text-[var(--danger)] hover:bg-[var(--danger)]/25 transition-all duration-200 cursor-pointer"
                aria-label="Stop generation"
                title="Stop generation"
              >
                <Square size={18} fill="currentColor" />
              </button>
            ) : (
              <button
                id="send-button"
                onClick={() => onSend()}
                disabled={!canSend}
                className={`p-3 rounded-full transition-all duration-300 cursor-pointer ${
                  canSend
                    ? 'bg-white text-black hover:bg-gray-200 shadow-[0_0_20px_rgba(255,255,255,0.6)] hover:shadow-[0_0_30px_rgba(255,255,255,0.8)] hover:scale-105 active:scale-95'
                    : 'text-[var(--text-muted)] bg-white/[0.03] cursor-not-allowed'
                }`}
                aria-label="Send message"
                title="Send (Enter)"
              >
                <Send size={18} />
              </button>
            )}
          </div>
        </div>

        {/* Voice listening indicator */}
        {isListening && (
          <div className="px-5 pb-3 -mt-1">
            <div className="flex items-center gap-2 text-xs text-[var(--danger)]">
              <span className="w-2 h-2 rounded-full bg-[var(--danger)] animate-pulse" />
              <span>Listening... speak now</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
