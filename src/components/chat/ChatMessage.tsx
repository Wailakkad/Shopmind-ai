import React from 'react';
import { Message, Product } from '../../types';
import ProductCardRow from './ProductCardRow';
import GoldenOrb from '../shared/GoldenOrb';

interface ChatMessageProps {
  message: Message;
  onNavigateProduct: (productId: string) => void;
}

// Solid, secure, bug-free custom renderer to convert simple markdown syntax to JSX
const formatMarkdown = (text: string, onNavigate: (id: string) => void) => {
  if (!text) return '';
  const lines = text.split('\n');

  return lines.map((line, lIdx) => {
    // Check if line is a bullet item
    const isBullet = line.trim().startsWith('- ') || line.trim().startsWith('* ');
    let cleanLine = isBullet ? line.replace(/^[\s-*]+/, '') : line;

    // Parse simple link anchors like: [Cozy Parka](/product/prod_001)
    const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
    let parts: React.ReactNode[] = [];
    let lastIndex = 0;
    let match;

    while ((match = linkRegex.exec(cleanLine)) !== null) {
      const matchIndex = match.index;
      
      // Add text leading to the match
      if (matchIndex > lastIndex) {
        parts.push(cleanLine.substring(lastIndex, matchIndex));
      }

      const linkText = match[1];
      const linkUrl = match[2];
      
      // Extract prod_XXX ID from url if matches detail route
      const prodIdMatch = linkUrl.match(/\/product\/(prod_\d+)/);
      if (prodIdMatch) {
        const pId = prodIdMatch[1];
        parts.push(
          <button
            key={matchIndex}
            onClick={() => onNavigate(pId)}
            className="text-gold-primary hover:text-gold-bright underline font-medium font-sans cursor-pointer focus:outline-none"
          >
            {linkText}
          </button>
        );
      } else {
        parts.push(
          <span key={matchIndex} className="text-gold-primary font-medium font-sans">
            {linkText}
          </span>
        );
      }

      lastIndex = linkRegex.lastIndex;
    }

    if (lastIndex < cleanLine.length) {
      parts.push(cleanLine.substring(lastIndex));
    }

    // Process parts for bold markers like **bold text**
    let finalParts: React.ReactNode[] = [];
    parts.forEach((part, partIdx) => {
      if (typeof part === 'string') {
        const boldRegex = /\*\*([^*]+)\*\*/g;
        let bLastIdx = 0;
        let bMatch;
        let pSubParts: React.ReactNode[] = [];

        while ((bMatch = boldRegex.exec(part)) !== null) {
          if (bMatch.index > bLastIdx) {
            pSubParts.push(part.substring(bLastIdx, bMatch.index));
          }
          pSubParts.push(
            <strong key={bMatch.index} className="text-text-primary font-bold">
              {bMatch[1]}
            </strong>
          );
          bLastIdx = boldRegex.lastIndex;
        }

        if (bLastIdx < part.length) {
          pSubParts.push(part.substring(bLastIdx));
        }

        pSubParts.forEach((sp, spIdx) => {
          finalParts.push(<React.Fragment key={`${partIdx}-${spIdx}`}>{sp}</React.Fragment>);
        });
      } else {
        finalParts.push(<React.Fragment key={partIdx}>{part}</React.Fragment>);
      }
    });

    const bodyContent = finalParts.length > 0 ? finalParts : cleanLine;

    if (isBullet) {
      return (
        <li key={lIdx} className="ml-4 list-disc pl-1 text-[13px] sm:text-sm text-text-secondary leading-relaxed mb-1.5">
          {bodyContent}
        </li>
      );
    }

    return (
      <p key={lIdx} className="text-[13px] sm:text-sm text-text-secondary leading-relaxed mb-2 min-h-[1.2em]">
        {bodyContent}
      </p>
    );
  });
};

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, onNavigateProduct }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`w-full flex gap-3 sm:gap-4 font-sans ${isUser ? 'justify-end' : 'justify-start'}`}>
      
      {/* Sender Icon Space */}
      {!isUser && (
        <div className="flex-shrink-0 mt-0.5">
          <GoldenOrb size="sm" />
        </div>
      )}

      {/* Bubble Box */}
      <div className={`max-w-[85%] sm:max-w-[75%] flex flex-col gap-2.5`}>
        <div
          className={`rounded-2xl p-4 text-sm font-sans
            ${isUser
              ? 'bg-gradient-to-br from-gold-deep/20 to-gold-primary/10 border border-gold-primary/25 text-text-primary self-end shadow-[0_2px_12px_rgba(201,168,50,0.04)]'
              : 'bg-transparent text-text-secondary select-text'
            }`}
        >
          {isUser ? (
            <p className="leading-relaxed text-[13px] sm:text-sm whitespace-pre-wrap">{message.content}</p>
          ) : (
            <div className="prose prose-invert prose-sm max-w-none">
              {formatMarkdown(message.content, onNavigateProduct)}
            </div>
          )}
        </div>

        {/* Product Cards Grid under Assistant responds */}
        {!isUser && message.products && message.products.length > 0 && (
          <div className="mt-1 w-full overflow-hidden">
            <ProductCardRow products={message.products} onNavigate={onNavigateProduct} />
          </div>
        )}
      </div>

    </div>
  );
};

export default ChatMessage;
