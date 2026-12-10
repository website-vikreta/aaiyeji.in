import { useState } from 'react';

interface RoyalImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  accentColor?: string;
  priority?: boolean;
  label?: string;
}

export function RoyalImage({
  src,
  alt,
  className = '',
  style,
  accentColor = '#6E1423',
  priority = false,
  label,
}: RoyalImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [errored, setErrored] = useState(false);

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: `radial-gradient(circle at 50% 35%, ${accentColor}55 0%, #120B0D 62%, #090708 100%)`,
        ...style,
      }}
    >
      {/* Architectural palace-arch shimmer backdrop while loading or if asset unavailable */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: loaded && !errored ? 0 : 0.75,
          transition: 'opacity 0.6s ease',
          pointerEvents: 'none',
        }}
      >
        <svg
          viewBox="0 0 320 400"
          style={{ width: '58%', height: '72%', opacity: 0.4 }}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M40 380 V165 C40 110 92 78 130 56 C146 46 154 34 160 20 C166 34 174 46 190 56 C228 78 280 110 280 165 V380"
            stroke="#D4AF37"
            strokeWidth="1.2"
          />
          <path
            d="M68 380 V174 C68 128 108 100 138 82 C148 75 155 66 160 56 C165 66 172 75 182 82 C212 100 252 128 252 174 V380"
            stroke="#D4AF37"
            strokeWidth="0.6"
            strokeDasharray="4 6"
          />
        </svg>
        {label && errored && (
          <span
            style={{
              position: 'absolute',
              fontFamily: 'var(--font-display)',
              fontSize: '0.7rem',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
              color: 'rgba(212,175,55,0.6)',
            }}
          >
            {label}
          </span>
        )}
      </div>

      {!errored && (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          onLoad={() => setLoaded(true)}
          onError={() => setErrored(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            opacity: loaded ? 1 : 0,
            transform: loaded ? 'scale(1)' : 'scale(1.04)',
            transition: 'opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1), transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      )}
    </div>
  );
}
