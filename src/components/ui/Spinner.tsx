import React from 'react';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Spinner: React.FC<SpinnerProps> = ({ size = 'md', className = '' }) => {
  let sizeClass = '';
  switch (size) {
    case 'sm':
      sizeClass = 'w-4 h-4 border-2';
      break;
    case 'md':
      sizeClass = 'w-8 h-8 border-3';
      break;
    case 'lg':
      sizeClass = 'w-12 h-12 border-4';
      break;
  }

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`animate-spin rounded-full border-t-gold-primary border-r-transparent border-b-gold-primary/30 border-l-transparent ${sizeClass}`}
        role="status"
      >
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
};

export default Spinner;
