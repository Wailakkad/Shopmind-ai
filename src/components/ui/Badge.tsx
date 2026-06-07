import React from 'react';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'success' | 'outline';
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'secondary',
  className = '',
  children,
  ...props
}) => {
  let badgeStyles = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize font-sans tracking-wide select-none';
  let variantStyles = '';

  switch (variant) {
    case 'primary':
      variantStyles = 'bg-gold-primary text-black';
      break;
    case 'secondary':
      variantStyles = 'bg-bg-elevated border border-border-medium text-text-secondary';
      break;
    case 'accent':
      variantStyles = 'bg-gold-primary/10 border border-gold-primary/30 text-gold-primary';
      break;
    case 'success':
      variantStyles = 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400';
      break;
    case 'outline':
      variantStyles = 'bg-transparent border border-border-medium text-text-secondary';
      break;
  }

  return (
    <span className={`${badgeStyles} ${variantStyles} ${className}`} {...props}>
      {children}
    </span>
  );
};

export default Badge;
