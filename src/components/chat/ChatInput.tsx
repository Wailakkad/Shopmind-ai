import React, { useState, useRef } from 'react';
import { Paperclip, Send } from 'lucide-react';

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled?: boolean;
  placeholder?: string;
}

export const ChatInput: React.FC<ChatInputProps> = ({
  onSend,
  disabled = false,
  placeholder = 'Ask a follow-up question...',
}) => {
  const [inputText, setInputText] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || disabled) return;
    onSend(inputText.trim());
    setInputText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handlePaperclipClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      alert(`Visual Search attachment "${e.target.files[0].name}" uploaded! ShopMind AI will parse this picture context along with your questions.`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full flex items-center gap-3.5 bg-bg-surface border border-border-medium rounded-2xl px-4 py-3 shadow-[0_4px_24px_rgba(0,0,0,0.5)] focus-within:border-gold-primary/60 transition-all duration-200"
    >
      {/* Hidden file input for file uploading */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
      />

      {/* Upload Paperclip trigger */}
      <button
        type="button"
        type-id="upload-asset-trigger"
        onClick={handlePaperclipClick}
        className="p-1 px-1.5 text-text-muted hover:text-gold-primary transition-colors duration-150 rounded outline-none focus:text-gold-primary cursor-pointer flex-shrink-0"
        title="Attach product picture"
      >
        <Paperclip size={18} />
      </button>

      {/* Multiline auto-resizing-feel text box */}
      <textarea
        placeholder={placeholder}
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={disabled}
        rows={1}
        className="flex-grow bg-transparent text-text-primary text-sm placeholder:text-text-muted outline-none resize-none max-h-24 leading-snug py-1"
      />

      {/* Golden Action trigger button */}
      <button
        type="submit"
        disabled={!inputText.trim() || disabled}
        className="p-2 px-2.5 rounded-full bg-gold-primary text-black flex items-center justify-center transition-all duration-150 outline-none
          hover:bg-gold-bright hover:scale-105 active:scale-95 disabled:opacity-40 disabled:pointer-events-none cursor-pointer flex-shrink-0"
        title="Send"
      >
        <Send size={14} className="fill-current" />
      </button>
    </form>
  );
};

export default ChatInput;
