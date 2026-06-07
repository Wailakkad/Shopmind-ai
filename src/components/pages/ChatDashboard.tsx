import React, { useEffect, useRef, useState } from 'react';
import { useChatStore } from '../../store/chatStore';
import { useUiStore } from '../../store/uiStore';
import ChatSidebar from '../chat/ChatSidebar';
import ChatInput from '../chat/ChatInput';
import ChatMessage from '../chat/ChatMessage';
import Topbar from '../layout/Topbar';
import GoldenOrb from '../shared/GoldenOrb';
import TypingIndicator from '../shared/TypingIndicator';
import { Sparkles, MessageSquare, ShieldCheck, Heart, UserPlus, Menu } from 'lucide-react';

interface ChatDashboardProps {
  onNavigate: (route: string, state?: any) => void;
  initialQuery?: string;
}

export const ChatDashboard: React.FC<ChatDashboardProps> = ({ onNavigate, initialQuery }) => {
  const {
    sessions,
    activeSessionId,
    messages,
    isLoading,
    isTyping,
    loadSessions,
    loadMessages,
    sendMessage,
    createSession,
    setActiveSession
  } = useChatStore();

  const { isSidebarOpen, setSidebarOpen } = useUiStore();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [hasTriggeredInitial, setHasTriggeredInitial] = useState(false);

  // Sync session lists on mount
  useEffect(() => {
    loadSessions();
  }, []);

  // Sync active threads when session identifier changes
  useEffect(() => {
    if (activeSessionId) {
      loadMessages(activeSessionId);
    }
  }, [activeSessionId]);

  // Handle immediate searches if user triggered suggestions on home segment
  useEffect(() => {
    if (initialQuery && !hasTriggeredInitial && sessions.length >= 0) {
      setHasTriggeredInitial(true);
      const startConversation = async () => {
        // Create standard session title
        const sid = await createSession(initialQuery);
        // Dispatch search immediately inside that session
        await sendMessage(initialQuery);
      };
      startConversation();
    }
  }, [initialQuery, sessions, hasTriggeredInitial]);

  // Smooth scroll to latest conversation response
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleChipSuggestion = async (query: string) => {
    const sid = await createSession(query);
    await sendMessage(query);
  };

  const handleUpgradeNavigation = () => {
    onNavigate('/settings', { triggerUpgrade: true });
  };

  const handleNavigateProduct = (productId: string) => {
    onNavigate(`/product/${productId}`);
  };

  return (
    <div className="h-screen w-full flex flex-col bg-bg-base overflow-hidden font-sans">
      {/* Top Banner Navigation Header */}
      <Topbar onNavigate={onNavigate} currentRoute="/chat" />

      {/* Primary content area */}
      <div className="flex-grow flex w-full overflow-hidden relative">
        
        {/* DESKTOP SIDEBAR GRID PANEL (Hidden on small systems if closed) */}
        <div className={`hidden md:block h-full transition-all duration-300 ${isSidebarOpen ? 'w-[320px]' : 'w-0 overflow-hidden'}`}>
          <ChatSidebar onUpgradeClick={handleUpgradeNavigation} />
        </div>

        {/* MOBILE OVERLAY DRAWER PANEL */}
        {isSidebarOpen && (
          <div className="md:hidden fixed inset-0 bg-black/75 z-40 flex">
            <div className="w-[320px] h-full bg-bg-surface">
              <ChatSidebar
                onUpgradeClick={handleUpgradeNavigation}
                onCloseMobile={() => setSidebarOpen(false)}
              />
            </div>
            {/* Click backdrop to close */}
            <div className="flex-grow h-full" onClick={() => setSidebarOpen(false)} />
          </div>
        )}

        {/* ACTIVE DIALOGS/WORKSPACE CHAT WINDOW (flex-1) */}
        <div className="flex-1 h-full flex flex-col justify-between overflow-hidden bg-bg-base relative">
          
          {/* Scrollable messages canvas */}
          <div className="flex-grow overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6 scrollbar">
            {messages.length > 0 ? (
              <div className="max-w-4xl mx-auto w-full flex flex-col gap-6">
                {messages.map((msg) => (
                  <ChatMessage
                    key={msg._id}
                    message={msg}
                    onNavigateProduct={handleNavigateProduct}
                  />
                ))}

                {/* Pulsing 3 golden bouncing typing spheres */}
                {isTyping && (
                  <div className="self-start pl-14">
                    <TypingIndicator />
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            ) : (
              // HERO EMPTY STATE WITH LARGE SHINING ORB
              <div className="max-w-3xl mx-auto w-full flex flex-col items-center justify-center text-center my-auto py-10 gap-8 select-none">
                
                <div className="relative">
                  <GoldenOrb size="md" />
                </div>

                <div className="flex flex-col gap-3">
                  <span className="text-xs text-gold-primary uppercase font-bold tracking-widest font-sans flex items-center justify-center gap-1">
                    <Sparkles size={11} className="animate-pulse" />
                    Find it by describing it
                  </span>
                  <h2 className="font-display font-extrabold text-2xl sm:text-4xl tracking-tight text-text-primary mt-2">
                    ShopMind AI assistant
                  </h2>
                  <p className="max-w-md mx-auto text-xs sm:text-sm text-text-secondary leading-relaxed">
                    Type a description of any items you want to discover. Our AI RAG system will scour full databases to deliver match vectors.
                  </p>
                </div>

                {/* Interactive recommendation triggers */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full mt-2">
                  
                  <div
                    onClick={() => handleChipSuggestion('fleece heavyweight jacket for winter')}
                    className="group bg-bg-surface border border-border-subtle hover:border-gold-primary/40 rounded-xl p-4 cursor-pointer transition-all hover:-translate-y-0.5 text-left flex flex-col gap-2.5"
                  >
                    <div className="w-8 h-8 rounded-lg bg-bg-hover flex items-center justify-center text-gold-primary">
                      <Sparkles size={14} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-text-primary group-hover:text-gold-primary transition-colors">
                        Heavyweight Fleece
                      </span>
                      <span className="text-[10px] text-text-muted mt-0.5 leading-snug line-clamp-2">
                        Discover thick winter wear in customizable earth color ranges.
                      </span>
                    </div>
                  </div>

                  <div
                    onClick={() => handleChipSuggestion('wireless noise cancelling headphones')}
                    className="group bg-bg-surface border border-border-subtle hover:border-gold-primary/40 rounded-xl p-4 cursor-pointer transition-all hover:-translate-y-0.5 text-left flex flex-col gap-2.5"
                  >
                    <div className="w-8 h-8 rounded-lg bg-bg-hover flex items-center justify-center text-gold-primary">
                      <MessageSquare size={14} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-text-primary group-hover:text-gold-primary transition-colors">
                        ANC Headsets
                      </span>
                      <span className="text-[10px] text-text-muted mt-0.5 leading-snug line-clamp-2">
                        Get high fidelity audio specs and rechargeable acoustic gear.
                      </span>
                    </div>
                  </div>

                  <div
                    onClick={() => handleChipSuggestion('amber glow candle and cozy blankets')}
                    className="group bg-bg-surface border border-border-subtle hover:border-gold-primary/40 rounded-xl p-4 cursor-pointer transition-all hover:-translate-y-0.5 text-left flex flex-col gap-2.5"
                  >
                    <div className="w-8 h-8 rounded-lg bg-bg-hover flex items-center justify-center text-gold-primary">
                      <Heart size={14} />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-text-primary group-hover:text-gold-primary transition-colors">
                        Cozy Living Pack
                      </span>
                      <span className="text-[10px] text-text-muted mt-0.5 leading-snug line-clamp-2">
                        Explore hand poured Amber soy wax products and plush blankets.
                      </span>
                    </div>
                  </div>

                </div>

              </div>
            )}
          </div>

          {/* Bottom fixed prompt bar container */}
          <div className="px-4 sm:px-6 lg:px-8 pb-6 bg-gradient-to-t from-bg-base via-bg-base/95 to-transparent pt-3 flex-shrink-0">
            <div className="max-w-4xl mx-auto w-full">
              <ChatInput onSend={sendMessage} disabled={isTyping} />
              <div className="text-center mt-3 text-[10px] text-text-muted leading-none select-none">
                Harnessed using deep vector dense indexes. Free tier limits apply.
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ChatDashboard;
