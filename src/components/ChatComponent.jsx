import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Menu, ArrowDown } from 'lucide-react';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import TypingIndicator from './TypingIndicator';
import WelcomeScreen from './WelcomeScreen';
import { sendMessage } from '../services/api';

/**
 * Main chat window component.
 * Manages messages, loading state, scroll behavior, and API interaction.
 */
export default function ChatComponent({ onToggleSidebar, onUpdateTitle }) {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);

  const messagesEndRef = useRef(null);
  const chatContainerRef = useRef(null);
  const abortControllerRef = useRef(null);

  // ─── Scroll Management ───
  const scrollToBottom = useCallback((behavior = 'smooth') => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  }, []);

  // Track if user has scrolled up
  const handleScroll = useCallback(() => {
    const container = chatContainerRef.current;
    if (!container) return;
    const { scrollTop, scrollHeight, clientHeight } = container;
    setShowScrollButton(scrollHeight - scrollTop - clientHeight > 120);
  }, []);

  // Auto-scroll on new messages
  useEffect(() => {
    if (!showScrollButton) {
      scrollToBottom();
    }
  }, [messages, isLoading, showScrollButton, scrollToBottom]);

  // ─── Send Message ───
  const handleSend = useCallback(async (directText) => {
    const text = (typeof directText === 'string' ? directText : inputValue).trim();
    if (!text || isLoading) return;

    const userMessage = {
      role: 'user',
      content: text,
      timestamp: Date.now(),
    };

    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputValue('');
    setIsLoading(true);

    if (messages.length === 0 && onUpdateTitle) {
      const shortTitle = text.length > 25 ? text.substring(0, 25) + '...' : text;
      onUpdateTitle(shortTitle);
    }

    // Create abort controller for cancellation
    const abortController = new AbortController();
    abortControllerRef.current = abortController;

    try {
      // Call backend API
      const response = await sendMessage(
        updatedMessages.map(({ role, content }) => ({ role, content })),
        abortController.signal,
      );

      const aiMessage = {
        role: 'assistant',
        content: response.content || response.message || 'I received your message but have no response to display.',
        imageUrl: response.imageUrl || response.image_url || null,
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      if (error.name === 'AbortError') {
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: '*Generation stopped by user.*',
            timestamp: Date.now(),
          },
        ]);
      } else {
        console.error('API Error:', error);
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content: `⚠️ **Error:** ${error.message}\n\nPlease check that the backend server is running on \`localhost:8080\` and try again.`,
            timestamp: Date.now(),
          },
        ]);
      }
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  }, [inputValue, isLoading, messages]);

  // ─── Stop Generation ───
  const handleStopGeneration = useCallback(() => {
    abortControllerRef.current?.abort();
  }, []);

  // ─── Suggestion Click ───
  const handleSuggestionClick = useCallback((prompt) => {
    setInputValue(prompt);
    // Immediately send the suggestion
    handleSend(prompt);
  }, [handleSend]);

  return (
    <div className="flex-1 flex flex-col h-full bg-transparent relative overflow-hidden">
      {/* Mobile Sidebar Toggle (Navbar removed) */}
      <div className="lg:hidden p-4 absolute top-0 left-0 z-20">
        <button
          id="sidebar-toggle"
          onClick={onToggleSidebar}
          className="p-2 glass rounded-xl text-[var(--text-secondary)] hover:text-white transition-all cursor-pointer"
          aria-label="Toggle sidebar"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* Messages area */}
      <div
        ref={chatContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto pt-16 lg:pt-0"
      >
        {messages.length === 0 ? (
          <WelcomeScreen onSuggestionClick={handleSuggestionClick} />
        ) : (
          <div className="max-w-5xl mx-auto px-4 py-6 space-y-5">
            {messages.map((msg, i) => (
              <ChatMessage key={i} message={msg} index={i} />
            ))}
            {isLoading && <TypingIndicator />}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Scroll-to-bottom button */}
      {showScrollButton && (
        <button
          onClick={() => scrollToBottom()}
          className="absolute bottom-28 left-1/2 -translate-x-1/2 p-2 rounded-full bg-[var(--bg-tertiary)] border border-white/10 text-[var(--text-secondary)] hover:text-white hover:bg-[var(--bg-hover)] shadow-lg transition-all duration-200 animate-fade-in-up cursor-pointer z-10"
          aria-label="Scroll to bottom"
        >
          <ArrowDown size={18} />
        </button>
      )}

      {/* Input area */}
      <div className="border-t border-white/[0.04] bg-black/30 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 py-4">
          <ChatInput
            value={inputValue}
            onChange={setInputValue}
            onSend={handleSend}
            isLoading={isLoading}
            onStopGeneration={handleStopGeneration}
          />
          <p className="text-center text-[10px] text-[var(--text-muted)] mt-3">
            Designed By Harshit Rajoriya
          </p>
        </div>
      </div>
    </div>
  );
}
