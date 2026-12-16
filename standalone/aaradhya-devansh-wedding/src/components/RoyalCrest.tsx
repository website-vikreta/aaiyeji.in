import { motion } from 'framer-motion';

interface RoyalCrestProps {
  initials: [string, string];
  size?: number;
  animate?: boolean;
  className?: string;
}

export function RoyalCrest({
  initials,
  size = 112,
  animate = true,
  className = '',
}: RoyalCrestProps) {
  const [first, second] = initials;

  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
      aria-label={`Royal monogram ${first} and ${second}`}
    >
      <svg
        viewBox="0 0 160 160"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="royalGoldGrad" x1="0" y1="0" x2="160" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7E7B4" />
            <stop offset="45%" stopColor="#D4AF37" />
            <stop offset="100%" stopColor="#9B7532" />
          </linearGradient>
        </defs>

        {/* Outer octagram / royal seal ring */}
        <motion.circle
          cx="80"
          cy="80"
          r="72"
          stroke="url(#royalGoldGrad)"
          strokeWidth="0.9"
          strokeOpacity="0.65"
          initial={animate ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.circle
          cx="80"
          cy="80"
          r="65"
          stroke="url(#royalGoldGrad)"
          strokeWidth="0.5"
          strokeDasharray="3 5"
          strokeOpacity="0.55"
          initial={animate ? { opacity: 0, rotate: -20 } : false}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Rajasthani cusped arch frame */}
        <motion.path
          d="M42 114 V68 C42 52 56 42 66 36 C73 32 77 27 80 22 C83 27 87 32 94 36 C104 42 118 52 118 68 V114 C104 124 92 128 80 128 C68 128 56 124 42 114 Z"
          stroke="url(#royalGoldGrad)"
          strokeWidth="1.2"
          initial={animate ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Crown finial */}
        <motion.path
          d="M72 19 L80 11 L88 19 L80 24 Z"
          stroke="url(#royalGoldGrad)"
          strokeWidth="1"
          fill="rgba(212,175,55,0.18)"
          initial={animate ? { scale: 0, opacity: 0 } : false}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Cardinal diamond accents */}
        <circle cx="80" cy="140" r="2.2" fill="url(#royalGoldGrad)" />
        <circle cx="16" cy="80" r="1.8" fill="url(#royalGoldGrad)" opacity="0.7" />
        <circle cx="144" cy="80" r="1.8" fill="url(#royalGoldGrad)" opacity="0.7" />
      </svg>

      {/* Monogram typography */}
      <motion.div
        initial={animate ? { opacity: 0, scale: 0.9 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{
          position: 'absolute',
          display: 'flex',
          alignItems: 'baseline',
          gap: '0.18em',
          fontFamily: 'var(--font-display)',
          fontSize: size * 0.22,
          letterSpacing: '0.06em',
          color: '#F5EFE6',
        }}
      >
        <span>{first}</span>
        <span
          style={{
            fontFamily: 'var(--font-editorial)',
            fontStyle: 'italic',
            fontSize: size * 0.16,
            color: '#D4AF37',
          }}
        >
          &amp;
        </span>
        <span>{second}</span>
      </motion.div>
    </div>
  );
}
