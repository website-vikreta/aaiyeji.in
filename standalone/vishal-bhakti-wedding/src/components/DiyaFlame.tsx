import React from 'react';

interface DiyaFlameProps {
  lit?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Animated Brass Diya Lamp:
 * Smoothly lights up with a warm radial aura and gentle organic flame flicker.
 */
export const DiyaFlame: React.FC<DiyaFlameProps> = ({
  lit = true,
  size = 'md',
  className = '',
}) => {
  const dims =
    size === 'sm' ? 'w-11 h-14' : size === 'lg' ? 'w-16 h-20 sm:w-20 sm:h-24' : 'w-14 h-16';

  return (
    <div
      aria-hidden="true"
      className={`relative inline-flex items-center justify-center select-none pointer-events-none ${dims} ${className}`}
    >
      {/* Warm Radial Glow */}
      <div
        className={`absolute -top-2 left-1/2 -translate-x-1/2 h-16 w-16 rounded-full bg-amber-400/40 blur-md transition-all duration-1000 ${
          lit ? 'opacity-100 scale-110' : 'opacity-0 scale-50'
        }`}
      />
      <svg viewBox="0 0 80 96" className="relative w-full h-full overflow-visible">
        <defs>
          <linearGradient id="diyaBrass" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F0C76B" />
            <stop offset="55%" stopColor="#B87E28" />
            <stop offset="100%" stopColor="#7A4C12" />
          </linearGradient>
          <radialGradient id="diyaFlameGrad" cx="50%" cy="65%" r="55%">
            <stop offset="0%" stopColor="#FFFDF2" />
            <stop offset="45%" stopColor="#FFD34E" />
            <stop offset="100%" stopColor="#E86A17" />
          </radialGradient>
        </defs>

        {/* Animated Flame */}
        <g
          className={lit ? 'animate-diya-flicker' : ''}
          style={{
            transformOrigin: '40px 50px',
            transform: lit ? 'scale(1)' : 'scale(0.1)',
            opacity: lit ? 1 : 0,
            transition: 'transform 700ms cubic-bezier(0.16, 1, 0.3, 1), opacity 600ms ease-out',
          }}
        >
          <path
            d="M40 12 C48 26, 52 38, 40 48 C28 38, 32 26, 40 12 Z"
            fill="url(#diyaFlameGrad)"
          />
          <ellipse cx="40" cy="39" rx="3.2" ry="6" fill="#FFFDF5" opacity="0.9" />
        </g>

        {/* Brass Diya Bowl */}
        <path
          d="M14 54 Q40 48 66 54 Q60 74 40 76 Q20 74 14 54 Z"
          fill="url(#diyaBrass)"
          stroke="#6B4210"
          strokeWidth="1.2"
        />
        {/* Diya Rim & Base */}
        <ellipse cx="40" cy="54" rx="26" ry="5" fill="#D49B3B" stroke="#7A4C12" strokeWidth="1" />
        <path d="M29 75 L51 75 L55 83 L25 83 Z" fill="url(#diyaBrass)" />
      </svg>
    </div>
  );
};
