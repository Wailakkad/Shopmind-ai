import React from 'react';

export const TypingIndicator: React.FC = () => {
  return (
    <div className="flex items-center gap-1.5 px-4 py-3 bg-bg-surface border border-border-subtle rounded-2xl w-fit font-sans shadow-md">
      <span className="text-xs text-text-secondary mr-1 animate-pulse">ShopMind AI is thinking</span>
      <div className="flex gap-1">
        <div className="w-1.5 h-1.5 bg-gold-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
        <div className="w-1.5 h-1.5 bg-gold-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
        <div className="w-1.5 h-1.5 bg-gold-primary rounded-full animate-bounce" />
      </div>
    </div>
  );
};

export default TypingIndicator;
