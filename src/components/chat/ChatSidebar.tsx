import React, { useState } from 'react';
import { useChatStore } from '../../store/chatStore';
import { PlusCircle, Search, Trash2, ShieldAlert, Sparkles, X, Menu } from 'lucide-react';

interface ChatSidebarProps {
  onUpgradeClick: () => void;
  onCloseMobile?: () => void;
}

export const ChatSidebar: React.FC<ChatSidebarProps> = ({ onUpgradeClick, onCloseMobile }) => {
  const { sessions, activeSessionId, setActiveSession, deleteSession, createSession } = useChatStore();
  const [searchQuery, setSearchQuery] = useState('');

  // Handle creating a brand new blank chat session safely
  const handleNewChat = () => {
    const defaultTitle = 'New Search Conversation';
    createSession(defaultTitle);
    if (onCloseMobile) onCloseMobile();
  };

  // Group conversations by date (Today, Yesterday, Last 7 Days)
  const getGroupedSessions = () => {
    const filtered = sessions.filter((s) =>
      s.title.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    const lastWeek = new Date(today);
    lastWeek.setDate(lastWeek.getDate() - 7);

    const grouped: { today: typeof sessions; yesterday: typeof sessions; older: typeof sessions } = {
      today: [],
      yesterday: [],
      older: [],
    };

    filtered.forEach((sess) => {
      const sessDate = new Date(sess.createdAt);
      if (sessDate >= today) {
        grouped.today.push(sess);
      } else if (sessDate >= yesterday) {
        grouped.yesterday.push(sess);
      } else {
        grouped.older.push(sess);
      }
    });

    return grouped;
  };

  const grouped = getGroupedSessions();

  const renderSessionPill = (session: any) => {
    const isActive = session._id === activeSessionId;
    return (
      <div
        key={session._id}
        className={`group flex items-center justify-between px-3 py-2.5 rounded-lg text-sm transition-all duration-150 cursor-pointer select-none
          ${isActive
            ? 'bg-bg-hover border border-gold-primary/30 text-text-primary'
            : 'text-text-secondary hover:bg-bg-hover/60 hover:text-text-primary'
          }`}
        onClick={() => {
          setActiveSession(session._id);
          if (onCloseMobile) onCloseMobile();
        }}
      >
        <span className="truncate max-w-[80%] font-medium font-sans">
          {session.title || 'Untitled Chat'}
        </span>
        
        {/* Soft delete icon only on hover or active */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (confirm('Erase this chat session?')) {
              deleteSession(session._id);
            }
          }}
          className="opacity-0 group-hover:opacity-100 p-1.5 rounded text-text-muted hover:text-red-400 hover:bg-bg-elevated transition-all duration-150 focus:opacity-100 cursor-pointer"
          title="Delete Conversation"
        >
          <Trash2 size={13} />
        </button>
      </div>
    );
  };

  return (
    <aside className="w-[320px] h-full bg-bg-surface border-r border-border-subtle flex flex-col justify-between flex-shrink-0 font-sans">
      
      {/* Upper Area */}
      <div className="flex flex-col gap-4 p-4 overflow-hidden h-full">
        {/* New Session + Header line */}
        <div className="flex items-center justify-between gap-2.5">
          <button
            onClick={handleNewChat}
            className="flex-grow flex items-center justify-center gap-2 bg-gradient-to-r from-gold-primary to-gold-deep text-black font-semibold text-xs py-2.5 px-4 rounded-lg hover:from-gold-bright hover:to-gold-primary hover:scale-[1.01] transition-all duration-150 cursor-pointer"
          >
            <PlusCircle size={15} />
            <span>New Chat</span>
          </button>
          
          {onCloseMobile && (
            <button
              onClick={onCloseMobile}
              className="md:hidden p-2 text-text-secondary hover:text-white rounded-lg bg-bg-hover"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Search bar */}
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-bg-input border border-border-medium rounded-lg pl-9 pr-3 py-2 text-xs text-text-primary placeholder:text-text-muted focus:border-gold-primary transition-all duration-150 outline-none"
          />
        </div>

        {/* Historic Sessions Area */}
        <div className="flex-grow overflow-y-auto pr-1 flex flex-col gap-5 mt-2 scrollbar">
          {/* Today Block */}
          {grouped.today.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider select-none px-1">
                Today
              </span>
              <div className="flex flex-col gap-1">
                {grouped.today.map(renderSessionPill)}
              </div>
            </div>
          )}

          {/* Yesterday Block */}
          {grouped.yesterday.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider select-none px-1">
                Yesterday
              </span>
              <div className="flex flex-col gap-1">
                {grouped.yesterday.map(renderSessionPill)}
              </div>
            </div>
          )}

          {/* Older Weeks Block */}
          {grouped.older.length > 0 && (
            <div className="flex flex-col gap-1.5">
              <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider select-none px-1">
                Last 7 Days
              </span>
              <div className="flex flex-col gap-1">
                {grouped.older.map(renderSessionPill)}
              </div>
            </div>
          )}

          {sessions.length === 0 && (
            <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
              <Sparkles size={20} className="text-text-muted mb-2 animate-pulse" />
              <p className="text-xs text-text-muted">No search history. Ask ShopMind AI to find products!</p>
            </div>
          )}
        </div>
      </div>

      {/* Upgrade Callout Badge Panel */}
      <div className="p-4 border-t border-border-subtle flex-shrink-0">
        <div
          onClick={onUpgradeClick}
          className="group relative bg-[#131313] border border-gold-primary/30 hover:border-gold-primary rounded-xl p-4 flex items-center justify-between gap-3 cursor-pointer transition-all duration-200 select-none shadow-[0_4px_16px_rgba(201,168,50,0.05)] hover:shadow-[0_4px_24px_rgba(201,168,50,0.12)] hover:-translate-y-0.5"
        >
          <div className="flex flex-col gap-1 max-w-[80%]">
            <div className="flex items-center gap-1">
              <Sparkles size={11} className="text-gold-primary animate-pulse" />
              <span className="text-xs font-bold text-text-primary tracking-wide">
                Unlock 15+ features
              </span>
            </div>
            <span className="text-[10px] text-text-secondary leading-normal">
              Advanced models & unlimited daily queries
            </span>
          </div>
          
          <div className="w-8 h-8 rounded-full bg-gold-primary text-black flex items-center justify-center font-bold text-sm transform transition-all duration-200 group-hover:scale-110">
            →
          </div>
        </div>
      </div>

    </aside>
  );
};

export default ChatSidebar;
