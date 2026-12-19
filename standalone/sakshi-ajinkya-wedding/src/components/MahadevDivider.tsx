import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { EASE_SILK, VIEWPORT_ONCE } from '../lib/motion';

interface MahadevDividerProps {
  variant: 'trishul' | 'damru' | 'crescent';
  className?: string;
}

/**
 * Reusable Indian wedding stationery divider combining thin antique-gold
 * linework with a single subtle Mahadev decorative motif (true RGBA WebP).
 */
export function MahadevDivider({
  variant,
  className = '',
}: MahadevDividerProps) {
  const prefersReduced = useReducedMotion() ?? false;

  const assetSrc =
    variant === 'trishul'
      ? WEDDING_DATA.illustrations.mahadevTrishul
      : variant === 'damru'
        ? WEDDING_DATA.illustrations.mahadevDamru
        : WEDDING_DATA.illustrations.mahadevCrescentMoon;

  const altText =
    variant === 'trishul'
      ? 'Antique gold Trishul ornament'
      : variant === 'damru'
        ? 'Antique gold Damru ornament'
        : 'Antique gold crescent moon ornament';

  const sizeClass =
    variant === 'trishul'
      ? 'h-12 w-8'
      : variant === 'damru'
        ? 'h-9 w-12'
        : 'h-8 w-11';

  return (
    <motion.div
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.85, ease: EASE_SILK }}
      className={`mx-auto flex w-full max-w-[260px] items-center justify-center gap-3.5 ${className}`}
    >
      {/* Left antique-gold hairline with tiny diamond finial */}
      <div className="flex flex-1 items-center gap-1.5" aria-hidden="true">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#B99A62]/65" />
        <span className="h-1 w-1 rotate-45 bg-[#B99A62]/70" />
      </div>

      {/* Central motif */}
      <motion.div
        animate={
          variant === 'damru' && !prefersReduced
            ? { rotate: [-3.5, 3.5, -3.5] }
            : undefined
        }
        transition={
          variant === 'damru'
            ? { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
            : undefined
        }
        className={`flex shrink-0 items-center justify-center ${sizeClass}`}
      >
        <img
          src={assetSrc}
          alt={altText}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-contain"
        />
      </motion.div>

      {/* Right antique-gold hairline with tiny diamond finial */}
      <div className="flex flex-1 items-center gap-1.5" aria-hidden="true">
        <span className="h-1 w-1 rotate-45 bg-[#B99A62]/70" />
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#B99A62]/65" />
      </div>
    </motion.div>
  );
}
