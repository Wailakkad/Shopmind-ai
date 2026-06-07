import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hoverEffect?: boolean;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  className = '',
  hoverEffect = true,
  children,
  ...props
}) => {
  return (
    <div
      className={`bg-bg-surface border border-border-subtle rounded-2xl p-6 font-sans transition-all duration-200
        ${hoverEffect ? 'hover:border-border-medium hover:-translate-y-0.5 shadow-[0_4px_24px_rgba(0,0,0,0.4)]' : ''}
        ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;
