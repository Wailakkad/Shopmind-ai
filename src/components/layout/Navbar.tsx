import React from 'react';
import { Sparkles, ShoppingBag } from 'lucide-react';
import { Button } from '../ui/Button';

interface NavbarProps {
  onNavigate: (route: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  return (
    <nav className="w-full bg-bg-base border-b border-border-subtle h-20 select-none font-sans sticky top-0 z-50">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo left */}
        <div
          onClick={() => onNavigate('/')}
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-primary to-gold-deep flex items-center justify-center shadow-[0_2px_8px_rgba(201,168,50,0.2)]">
            <ShoppingBag size={18} className="text-black" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight text-white group-hover:text-gold-primary transition-colors duration-150">
            ShopMind <span className="text-gold-primary">AI</span>
          </span>
        </div>

        {/* Navigation links center */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a
            href="#features"
            className="text-text-secondary hover:text-white transition-colors duration-150"
          >
            Features
          </a>
          <a
            href="#how-it-works"
            className="text-text-secondary hover:text-white transition-colors duration-150"
          >
            How it works
          </a>
          <a
            href="#pricing"
            className="text-text-secondary hover:text-white transition-colors duration-150"
          >
            Pricing
          </a>
        </div>

        {/* Buttons right */}
        <div className="flex items-center gap-3">
          <Button
            variant="primary"
            size="sm"
            onClick={() => onNavigate('/chat')}
            className="cursor-pointer"
          >
            Start Chatting
          </Button>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
