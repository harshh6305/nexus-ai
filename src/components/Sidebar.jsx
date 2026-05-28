import React from 'react';
import { MessageSquarePlus, Trash2, MessageSquare, Settings } from 'lucide-react';
import NexusLogo from './NexusLogo';

/**
 * Sidebar with conversation history, new chat, and settings.
 *
 * @param {Object} props
 * @param {Array} props.conversations - List of {id, title, timestamp}
 * @param {string} props.activeId - Currently active conversation ID
 * @param {function} props.onSelect - Select a conversation
 * @param {function} props.onNew - Create a new conversation
 * @param {function} props.onDelete - Delete a conversation
 * @param {boolean} props.isOpen - Whether sidebar is open (mobile)
 * @param {function} props.onClose - Close sidebar (mobile)
 */
export default function Sidebar({
  conversations,
  activeId,
  onSelect,
  onNew,
  onDelete,
  isOpen,
  onClose,
}) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed lg:relative z-50 h-full flex flex-col glass border-r border-white/[0.06] transition-transform duration-300 ease-out w-72
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Header */}
        <div className="p-5 pb-4">
          <div className="flex items-center gap-3 mb-5">
            <NexusLogo className="w-9 h-9" />
            <div>
              <h1 className="text-base font-semibold text-white tracking-tight">NexusAI</h1>
              <p className="text-[11px] text-[var(--text-muted)] tracking-wide">Intelligent Assistant</p>
            </div>
          </div>

          <button
            id="new-chat-button"
            onClick={() => { onNew(); onClose?.(); }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-black text-sm font-bold hover:bg-gray-200 transition-all duration-200 shadow-[0_0_15px_rgba(255,255,255,0.4)] hover:shadow-[0_0_25px_rgba(255,255,255,0.6)] hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            <MessageSquarePlus size={16} />
            New Chat
          </button>
        </div>

        {/* Conversation list */}
        <div className="flex-1 overflow-y-auto px-3 py-1">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-[var(--text-muted)] px-2 mb-2">
            Recent
          </p>
          <div className="space-y-0.5">
            {conversations.length === 0 ? (
              <p className="text-[var(--text-muted)] text-xs px-3 py-4 text-center italic">
                No conversations yet
              </p>
            ) : (
              conversations.map((conv) => (
                <div
                  key={conv.id}
                  className={`group flex items-center gap-2 px-3 py-2.5 rounded-xl cursor-pointer transition-all duration-200 ${
                    conv.id === activeId
                      ? 'bg-[var(--accent)]/10 text-white border border-[var(--accent)]/20'
                      : 'text-[var(--text-secondary)] hover:bg-white/[0.04] hover:text-[var(--text-primary)] border border-transparent'
                  }`}
                  onClick={() => { onSelect(conv.id); onClose?.(); }}
                >
                  <MessageSquare size={14} className="flex-shrink-0 opacity-60" />
                  <span className="flex-1 text-sm truncate">{conv.title}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); onDelete(conv.id); }}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-[var(--danger)]/15 hover:text-[var(--danger)] transition-all duration-200 cursor-pointer"
                    aria-label="Delete conversation"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-white/[0.06]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[var(--accent)]/30 to-[var(--accent)]/10 flex items-center justify-center border border-white/10">
              <span className="text-sm">⚡</span>
            </div>
            <div className="flex-1">
              <p className="text-xs font-medium text-[var(--text-primary)]">NexusAI v1.0</p>
              <p className="text-[10px] text-[var(--text-muted)]">Ready</p>
            </div>
            <button
              className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-white/5 transition-colors cursor-pointer"
              aria-label="Settings"
            >
              <Settings size={16} />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
