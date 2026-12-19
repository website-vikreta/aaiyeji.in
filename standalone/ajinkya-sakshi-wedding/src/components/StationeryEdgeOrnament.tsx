import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { WEDDING_DATA } from '../data/weddingData';
import { SPRING_SCROLL } from '../lib/motion';

export type OrnamentVariant = 'family' | 'celebrations' | 'venue' | 'gallery';

interface StationeryEdgeOrnamentProps {
  variant: OrnamentVariant;
}

/**
 * Purposeful, restrained outer-edge botanical & antique-gold filigree accents.
 * Strictly hugs the outer edges/corners so the central 60% content remains
 * completely clean, airy, and readable. Each section gets its own distinct
 * composition (never repeating the same cluster).
 */
export function StationeryEdgeOrnament({ variant }: StationeryEdgeOrnamentProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smooth = useSpring(scrollYProgress, SPRING_SCROLL);

  // Very subtle, calm outer-branch parallax
  const driftUp = useTransform(smooth, [0, 1], [14, -14]);
  const driftDown = useTransform(smooth, [0, 1], [-12, 12]);

  if (variant === 'family') {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Extremely faint half-mandala gold watermark peeking from top center */}
        <svg
          viewBox="0 0 280 120"
          className="absolute top-0 left-1/2 h-28 w-72 -translate-x-1/2 opacity-[0.08]"
          fill="none"
        >
          <circle cx="140" cy="0" r="96" stroke="#B99A62" strokeWidth="0.9" strokeDasharray="3 4" />
          <circle cx="140" cy="0" r="78" stroke="#B99A62" strokeWidth="0.8" />
          <circle cx="140" cy="0" r="56" stroke="#B99A62" strokeWidth="0.7" />
          {Array.from({ length: 9 }, (_, i) => {
            const angle = ((i * 22.5) * Math.PI) / 180;
            const x = 140 + Math.cos(angle) * 78;
            const y = Math.sin(angle) * 78;
            return <circle key={i} cx={x} cy={y} r="2.2" fill="#B99A62" />;
          })}
        </svg>

        {/* Symmetrical fine gold & sage jasmine sprigs tucked into top corners */}
        <motion.svg
          style={prefersReduced ? undefined : { y: driftDown }}
          viewBox="0 0 96 110"
          className="absolute top-4 left-2 h-24 w-20 opacity-75 will-change-transform"
          fill="none"
        >
          <path
            d="M 8 8 C 20 26, 36 32, 62 28 M 14 14 C 12 42, 22 64, 34 86"
            stroke="#A7AE91"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
          {/* Tiny sage leaves */}
          <path d="M 28 24 Q 36 14 44 20 Q 36 28 28 24 Z" fill="#A7AE91" fillOpacity="0.45" />
          <path d="M 16 44 Q 6 52 14 60 Q 22 52 16 44 Z" fill="#A7AE91" fillOpacity="0.4" />
          {/* Tiny white mogra buds with gold centers */}
          <circle cx="62" cy="28" r="3.5" fill="#FDF6EC" stroke="#B99A62" strokeWidth="0.9" />
          <circle cx="62" cy="28" r="1.1" fill="#B99A62" />
          <circle cx="34" cy="86" r="3" fill="#FDF6EC" stroke="#B99A62" strokeWidth="0.9" />
          <circle cx="34" cy="86" r="1" fill="#B99A62" />
        </motion.svg>

        <motion.svg
          style={prefersReduced ? undefined : { y: driftDown }}
          viewBox="0 0 96 110"
          className="absolute top-4 right-2 h-24 w-20 -scale-x-100 opacity-75 will-change-transform"
          fill="none"
        >
          <path
            d="M 8 8 C 20 26, 36 32, 62 28 M 14 14 C 12 42, 22 64, 34 86"
            stroke="#A7AE91"
            strokeWidth="1.05"
            strokeLinecap="round"
          />
          <path d="M 28 24 Q 36 14 44 20 Q 36 28 28 24 Z" fill="#A7AE91" fillOpacity="0.45" />
          <path d="M 16 44 Q 6 52 14 60 Q 22 52 16 44 Z" fill="#A7AE91" fillOpacity="0.4" />
          <circle cx="62" cy="28" r="3.5" fill="#FDF6EC" stroke="#B99A62" strokeWidth="0.9" />
          <circle cx="62" cy="28" r="1.1" fill="#B99A62" />
          <circle cx="34" cy="86" r="3" fill="#FDF6EC" stroke="#B99A62" strokeWidth="0.9" />
          <circle cx="34" cy="86" r="1" fill="#B99A62" />
        </motion.svg>
      </div>
    );
  }

  if (variant === 'celebrations') {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Fine antique-gold filigree vine tucked cleanly in top-right outer corner */}
        <svg
          viewBox="0 0 90 120"
          className="absolute top-5 right-2.5 h-28 w-20 opacity-55"
          fill="none"
        >
          <path
            d="M 82 8 C 64 22, 54 44, 62 76 C 66 92, 58 104, 48 112"
            stroke="#B99A62"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <path d="M 60 36 Q 44 30 38 40 Q 48 46 60 36 Z" stroke="#B99A62" strokeWidth="0.8" />
          <circle cx="48" cy="112" r="2" fill="#B99A62" fillOpacity="0.6" />
        </svg>

        {/* Restrained single blush lotus petal resting at lower-left outer edge */}
        <img
          src={WEDDING_DATA.illustrations.lotusPetalSingle}
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute bottom-8 left-3 h-8 w-11 -rotate-12 object-contain opacity-65"
        />
      </div>
    );
  }

  if (variant === 'venue') {
    return (
      <div
        ref={ref}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Delicate sage botanical branch with mogra buds extending softly from upper-left edge */}
        <motion.svg
          style={prefersReduced ? undefined : { y: driftUp }}
          viewBox="0 0 110 150"
          className="absolute top-8 left-1 h-32 w-24 opacity-80 will-change-transform"
          fill="none"
        >
          <path
            d="M 2 14 C 24 34, 40 58, 36 108 C 34 124, 42 136, 52 144"
            stroke="#A7AE91"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path d="M 26 42 Q 44 34 52 46 Q 38 54 26 42 Z" fill="#A7AE91" fillOpacity="0.45" />
          <path d="M 35 76 Q 16 82 22 96 Q 36 90 35 76 Z" fill="#A7AE91" fillOpacity="0.38" />
          <path d="M 37 104 Q 56 98 62 110 Q 48 116 37 104 Z" fill="#A7AE91" fillOpacity="0.42" />
          {/* Mogra buds */}
          <circle cx="52" cy="46" r="3" fill="#FDF6EC" stroke="#B99A62" strokeWidth="0.85" />
          <circle cx="52" cy="144" r="3.2" fill="#FDF6EC" stroke="#B99A62" strokeWidth="0.85" />
          <circle cx="52" cy="144" r="1" fill="#B99A62" />
        </motion.svg>

        {/* Subtle antique-gold filigree stem at lower-right edge */}
        <motion.svg
          style={prefersReduced ? undefined : { y: driftDown }}
          viewBox="0 0 90 120"
          className="absolute right-1.5 bottom-6 h-28 w-20 opacity-60 will-change-transform"
          fill="none"
        >
          <path
            d="M 86 112 C 66 94, 56 68, 64 36 C 68 22, 58 14, 48 10"
            stroke="#B99A62"
            strokeWidth="0.95"
            strokeLinecap="round"
          />
          <path d="M 62 72 Q 44 68 40 78 Q 52 84 62 72 Z" fill="#B99A62" fillOpacity="0.22" />
          <circle cx="48" cy="10" r="2.2" fill="#B99A62" fillOpacity="0.65" />
        </motion.svg>
      </div>
    );
  }

  // variant === 'gallery' — slightly richer asymmetrical luxury wedding album corners
  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Top-right sage & blush botanical garland curving gently inward */}
      <motion.svg
        style={prefersReduced ? undefined : { y: driftDown }}
        viewBox="0 0 130 170"
        className="absolute top-6 right-1 h-40 w-28 opacity-80 will-change-transform"
        fill="none"
      >
        <path
          d="M 126 10 C 98 28, 76 58, 84 110 C 88 134, 74 150, 60 162"
          stroke="#A7AE91"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <path d="M 94 36 Q 74 28 66 40 Q 82 48 94 36 Z" fill="#A7AE91" fillOpacity="0.45" />
        <path d="M 82 74 Q 102 68 108 82 Q 92 88 82 74 Z" fill="#A7AE91" fillOpacity="0.4" />
        <path d="M 84 114 Q 64 110 58 122 Q 74 128 84 114 Z" fill="#A7AE91" fillOpacity="0.42" />
        {/* Delicate blush-pink blossom & mogra buds */}
        <circle cx="66" cy="40" r="5" fill="#F7DCE2" stroke="#B99A62" strokeWidth="0.75" />
        <circle cx="66" cy="40" r="1.4" fill="#B99A62" />
        <circle cx="58" cy="122" r="4" fill="#FDF6EC" stroke="#B99A62" strokeWidth="0.8" />
        <circle cx="60" cy="162" r="3" fill="#F7DCE2" stroke="#B99A62" strokeWidth="0.75" />
      </motion.svg>

      {/* Lower-left gold filigree vine + soft lotus petals cluster */}
      <motion.div
        style={prefersReduced ? undefined : { y: driftUp }}
        className="absolute bottom-10 left-2 flex flex-col items-start will-change-transform"
      >
        <img
          src={WEDDING_DATA.illustrations.lotusPetalsCluster}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-10 w-14 -rotate-6 object-contain opacity-70"
        />
        <svg viewBox="0 0 80 70" className="-mt-2 h-16 w-20 opacity-55" fill="none">
          <path
            d="M 6 62 C 22 46, 44 38, 72 44"
            stroke="#B99A62"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
          <circle cx="72" cy="44" r="2" fill="#B99A62" fillOpacity="0.65" />
        </svg>
      </motion.div>
    </div>
  );
}
