import React from 'react';
import { ShoppingBag, Menu, MessageSquare, Settings } from 'lucide-react';
import { useUiStore } from '../../store/uiStore';

interface TopbarProps {
  onNavigate: (route: string) => void;
  currentRoute: string;
}

export const Topbar: React.FC<TopbarProps> = ({ onNavigate, currentRoute }) => {
  const { toggleSidebar } = useUiStore();

  return (
    <header className="w-full bg-bg-base/90 backdrop-blur-xl border-b border-border-subtle h-16 flex-shrink-0 select-none font-sans sticky top-0 z-40 px-4 sm:px-6">
      <div className="h-full flex items-center justify-between w-full">

        {/* Left Side: Mobile Menu Button + Main Logo */}
        <div className="flex items-center gap-3">
          {currentRoute === '/chat' && (
            <button
              onClick={toggleSidebar}
              className="p-2 text-text-secondary hover:text-white hover:bg-bg-hover rounded-lg transition-colors border border-transparent hover:border-border-subtle cursor-pointer"
              title="Toggle sidebar list"
            >
              <Menu size={18} />
            </button>
          )}

          <div
            onClick={() => onNavigate('/chat')}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold-primary to-gold-deep flex items-center justify-center">
              <ShoppingBag size={14} className="text-black" />
            </div>
            <span className="font-display font-bold text-base tracking-tight text-white group-hover:text-gold-primary transition-colors duration-150 hidden sm:inline-block">
              ShopMind <span className="text-gold-primary">AI</span>
            </span>
          </div>
        </div>

        {/* Center: Interactive Tabs navigation */}
        <nav className="flex items-center gap-4 sm:gap-6 text-sm font-medium">
          <button
            onClick={() => onNavigate('/chat')}
            className={`flex items-center gap-1.5 py-1.5 px-3 rounded-md transition-colors duration-150 cursor-pointer
              ${currentRoute === '/chat'
                ? 'text-gold-primary bg-gold-primary/5 border border-gold-primary/20'
                : 'text-text-secondary hover:text-white hover:bg-bg-hover'
              }`}
          >
            <MessageSquare size={14} />
            <span className="hidden xs:inline">Chat</span>
          </button>

          <button
            onClick={() => onNavigate('/settings')}
            className={`flex items-center gap-1.5 py-1.5 px-3 rounded-md transition-colors duration-150 cursor-pointer
              ${currentRoute === '/settings'
                ? 'text-gold-primary bg-gold-primary/5 border border-gold-primary/20'
                : 'text-text-secondary hover:text-white hover:bg-bg-hover'
              }`}
          >
            <Settings size={14} />
            <span className="hidden xs:inline">Settings</span>
          </button>
        </nav>

      </div>
    </header>
  );
};

export default Topbar;
