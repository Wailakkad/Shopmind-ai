import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  children?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className = '', children, ...props }, ref) => {
    let baseStyles = 'inline-flex items-center justify-center font-medium font-sans rounded-[10px] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold-primary/30 disabled:opacity-50 disabled:pointer-events-none';
    
    let variantStyles = '';
    switch (variant) {
      case 'primary':
        variantStyles = 'bg-gradient-to-r from-gold-primary to-gold-deep text-black font-semibold shadow-[0_4px_12px_rgba(201,168,50,0.15)] hover:from-gold-bright hover:to-gold-primary hover:scale-[1.02] active:scale-[0.98]';
        break;
      case 'secondary':
        variantStyles = 'bg-transparent border border-gold-primary text-gold-primary hover:bg-gold-primary/10 active:bg-gold-primary/20';
        break;
      case 'ghost':
        variantStyles = 'bg-transparent text-text-secondary hover:bg-bg-hover hover:text-white';
        break;
      case 'danger':
        variantStyles = 'bg-transparent border border-red-500/40 text-red-400 hover:bg-red-500/10 active:bg-red-500/20';
        break;
    }

    let sizeStyles = '';
    switch (size) {
      case 'sm':
        sizeStyles = 'px-3 py-1.5 text-xs';
        break;
      case 'md':
        sizeStyles = 'px-6 py-3 text-sm';
        break;
      case 'lg':
        sizeStyles = 'px-8 py-4 text-base';
        break;
      case 'icon':
        sizeStyles = 'p-2.5 rounded-full';
        break;
    }

    return (
      <button
        ref={ref}
        className={`${baseStyles} ${variantStyles} ${sizeStyles} ${className}`}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
export default Button;
