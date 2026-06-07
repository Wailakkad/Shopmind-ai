import React from 'react';

interface GoldenOrbProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const GoldenOrb: React.FC<GoldenOrbProps> = ({ size = 'md', className = '' }) => {
  let sizeClass = '';
  switch (size) {
    case 'sm':
      sizeClass = 'w-10 h-10 shadow-[0_0_20px_rgba(201,168,50,0.2)]';
      break;
    case 'md':
      sizeClass = 'w-24 h-24 shadow-[0_0_40px_rgba(201,168,50,0.3)]';
      break;
    case 'lg':
      sizeClass = 'w-48 h-48 sm:w-56 sm:h-56 shadow-[0_0_60px_rgba(201,168,50,0.35)]';
      break;
    case 'xl':
      sizeClass = 'w-64 h-64 shadow-[0_0_80px_rgba(201,168,50,0.4)]';
      break;
  }

  return (
    <div className={`relative flex items-center justify-center select-none ${className}`}>
      {/* Outer ambient blur glow behind the sphere */}
      <div className="absolute inset-0 rounded-full bg-radial from-gold-primary/35 via-gold-deep/10 to-transparent blur-2xl scale-125" />

      {/* Layered 3D Liquid Orb element with standard golden-black metallic gradients */}
      <div
        className={`golden-orb-anim rounded-full transition-transform duration-300 ${sizeClass}`}
        style={{
          background: 'radial-gradient(circle at 35% 35%, #F0D36B 0%, #C9A832 25%, #8B7420 50%, #2E250A 80%, #050505 100%)',
          boxShadow: 'inset -12px -12px 30px rgba(0,0,0,0.9), inset 12px 12px 25px rgba(255,255,255,0.45)',
        }}
      >
        {/* Mirror/liquid shimmer highlight overlay */}
        <div
          className="absolute inset-[10%] rounded-full opacity-65"
          style={{
            background: 'linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 40%, rgba(0,0,0,0) 100%)',
          }}
        />
        {/* Soft hot spot reflected light edge */}
        <div
          className="absolute inset-[5%] rounded-full opacity-40 mix-blend-overlay"
          style={{
            background: 'radial-gradient(circle at 65% 65%, #FFFFFF 0%, transparent 60%)',
          }}
        />
      </div>
    </div>
  );
};

export default GoldenOrb;
