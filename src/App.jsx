import React, { useState, useCallback } from 'react';
import Sidebar from './components/Sidebar';
import ChatComponent from './components/ChatComponent';

/**
 * Root application component.
 * Manages sidebar state and conversation routing.
 */
export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [conversations, setConversations] = useState([
    {
      id: 'default',
      title: 'New Chat',
      timestamp: Date.now(),
    },
  ]);
  const [activeConversationId, setActiveConversationId] = useState('default');

  const handleNewChat = useCallback(() => {
    const id = `chat-${Date.now()}`;
    setConversations((prev) => [
      { id, title: 'New Chat', timestamp: Date.now() },
      ...prev,
    ]);
    setActiveConversationId(id);
  }, []);

  const handleDeleteConversation = useCallback((id) => {
    setConversations((prev) => {
      const filtered = prev.filter((c) => c.id !== id);
      if (filtered.length === 0) {
        const newId = `chat-${Date.now()}`;
        setActiveConversationId(newId);
        return [{ id: newId, title: 'New Chat', timestamp: Date.now() }];
      }
      if (id === activeConversationId) {
        setActiveConversationId(filtered[0].id);
      }
      return filtered;
    });
  }, [activeConversationId]);

  const handleUpdateTitle = useCallback((newTitle) => {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === activeConversationId ? { ...c, title: newTitle } : c
      )
    );
  }, [activeConversationId]);

  return (
    <div className="flex h-screen overflow-hidden bg-black relative">
      {/* Background Effect Layer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="orb orb-orange w-64 h-64 md:w-[500px] md:h-[500px] top-[-50px] md:top-[-100px] left-0 md:left-[10%] opacity-40"></div>
        <div className="orb orb-blue w-72 h-72 md:w-[600px] md:h-[600px] bottom-[-100px] md:bottom-[-150px] right-[-20px] md:right-[-50px] opacity-30 animation-delay-2000"></div>
        <div className="orb orb-orange w-48 h-48 md:w-[300px] md:h-[300px] top-[30%] md:top-[40%] left-[20%] md:left-[30%] opacity-20 animation-delay-4000"></div>
        
        {/* Subtle Watermark */}
        <div className="absolute bottom-4 left-0 w-full text-center select-none opacity-5">
          <h1 className="text-[5rem] sm:text-[8rem] md:text-[12rem] font-bold tracking-tighter text-transparent" style={{ WebkitTextStroke: '2px white' }}>
            NEXUS
          </h1>
        </div>
      </div>

      {/* Main Content (Elevated) */}
      <div className="relative z-10 flex w-full h-full">
        <Sidebar
          conversations={conversations}
          activeId={activeConversationId}
          onSelect={setActiveConversationId}
          onNew={handleNewChat}
          onDelete={handleDeleteConversation}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <ChatComponent
          key={activeConversationId}
          onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
          onUpdateTitle={handleUpdateTitle}
        />
      </div>
    </div>
  );
}
