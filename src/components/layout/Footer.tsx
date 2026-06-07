import React from 'react';
import { ShoppingBag } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-bg-surface/55 border-t border-border-subtle py-12 select-none font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand Left */}
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-gradient-to-br from-gold-primary to-gold-deep flex items-center justify-center">
            <ShoppingBag size={12} className="text-black" />
          </div>
          <span className="font-display font-semibold text-sm tracking-tight text-white">
            ShopMind <span className="text-gold-primary">AI</span>
          </span>
        </div>

        {/* Links Middle */}
        <div className="flex items-center gap-6 text-xs text-text-muted">
          <span className="hover:text-gold-primary transition-colors duration-150 cursor-pointer">Terms of Service</span>
          <span className="hover:text-gold-primary transition-colors duration-150 cursor-pointer">Privacy Policy</span>
          <span className="hover:text-gold-primary transition-colors duration-150 cursor-pointer">Contact Us</span>
        </div>

        {/* Year Right */}
        <span className="text-xs text-text-muted">
          &copy; {new Date().getFullYear()} ShopMind AI. All rights reserved.
        </span>

      </div>
    </footer>
  );
};

export default Footer;
