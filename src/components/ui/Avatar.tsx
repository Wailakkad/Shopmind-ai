import React from 'react';

interface AvatarProps {
  src?: string | null;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  goldRing?: boolean;
  className?: string;
}

export const Avatar: React.FC<AvatarProps> = ({
  src,
  name = 'User',
  size = 'md',
  goldRing = false,
  className = '',
}) => {
  let sizeClass = '';
  switch (size) {
    case 'sm':
      sizeClass = 'w-8 h-8 text-xs';
      break;
    case 'md':
      sizeClass = 'w-10 h-10 text-sm';
      break;
    case 'lg':
      sizeClass = 'w-16 h-16 text-xl';
      break;
    case 'xl':
      sizeClass = 'w-20 h-20 text-2xl'; // 80px diameter
      break;
  }

  const initials = name
    .split(' ')
    .map((p) => p.charAt(0))
    .join('')
    .substring(0, 2)
    .toUpperCase();

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full overflow-hidden select-none bg-bg-hover text-text-secondary border border-border-medium flex-shrink-0
        ${sizeClass}
        ${goldRing ? 'ring-2 ring-gold-primary ring-offset-2 ring-offset-bg-base shadow-[0_0_12px_rgba(201,168,50,0.3)]' : ''}
        ${className}`}
    >
      {src ? (
        <img
          src={src}
          alt={name}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
          onError={(e) => {
            // Fallback to initials if image crashes
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
      ) : (
        <span className="font-semibold text-gold-primary font-sans">{initials || 'U'}</span>
      )}
    </div>
  );
};

export default Avatar;
