import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  label?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className = '', type = 'text', error, label, ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5 font-sans">
        {label && (
          <label className="text-xs font-semibold uppercase tracking-wider text-text-secondary select-none">
            {label}
          </label>
        )}
        <div className="relative">
          <input
            type={type}
            className={`w-full bg-bg-input border border-border-medium rounded-[10px] px-4 py-3 text-sm text-text-primary placehold-text-muted transition-all duration-200 outline-none
              focus:border-gold-primary focus:ring-2 focus:ring-gold-primary/25 disabled:opacity-50 disabled:bg-bg-base/50
              ${error ? 'border-red-500/60 focus:border-red-500 focus:ring-red-500/20' : ''}
              ${className}`}
            ref={ref}
            {...props}
          />
        </div>
        {error && <span className="text-xs text-red-400 mt-0.5">{error}</span>}
      </div>
    );
  }
);

Input.displayName = 'Input';
export default Input;
