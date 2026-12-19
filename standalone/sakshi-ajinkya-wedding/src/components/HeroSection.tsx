import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { WEDDING_DATA, type Language } from '../data/weddingData';
import { EASE_SILK, SPRING_SCROLL } from '../lib/motion';

interface HeroSectionProps {
  lang: Language;
  isRevealed: boolean;
}

export function HeroSection({ lang, isRevealed }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, SPRING_SCROLL);

  // Restrained editorial scroll motion: background slowly scales 1 -> 1.06, names drift up & fade
  const bgScale = useTransform(smooth, [0, 1], [1, 1.06]);
  const textY = useTransform(smooth, [0, 1], [0, -56]);
  const textOpacity = useTransform(smooth, [0, 0.72], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative flex h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#EEF5FA]"
    >
      {/* Full-Bleed Dominant Mahadev & Parvati Temple Illustration */}
      <motion.div
        style={prefersReduced ? undefined : { scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={WEDDING_DATA.illustrations.heroScene}
          alt="Mahadev and Parvati walking hand in hand toward a sacred temple beneath Mount Kailash"
          loading="eager"
          decoding="sync"
          className="h-full w-full object-cover object-bottom"
        />
        {/* Subtle upper sky wash so editorial typography breathes with high legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[38%] bg-gradient-to-b from-[#FDF6EC]/50 via-[#EEF5FA]/20 to-transparent"
        />
      </motion.div>

      {/* Upper Editorial Typography */}
      <motion.div
        style={
          prefersReduced
            ? undefined
            : { y: textY, opacity: textOpacity }
        }
        className="relative z-10 flex flex-col items-center px-6 pt-16 text-center will-change-transform"
      >
        {/* Delicate Antique-Gold Crescent Moon Ornament */}
        <motion.img
          src={WEDDING_DATA.illustrations.mahadevCrescentMoon}
          alt=""
          aria-hidden="true"
          initial={{ opacity: 0, scale: prefersReduced ? 1 : 0.92 }}
          animate={isRevealed ? { opacity: 0.9, scale: 1 } : { opacity: 0 }}
          transition={{ duration: 1.0, delay: 0.1, ease: EASE_SILK }}
          className="mb-3 h-7 w-10 object-contain"
        />

        <motion.p
          initial={{ opacity: 0, y: prefersReduced ? 0 : 10 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0 }}
          transition={{ duration: 0.85, delay: 0.15, ease: EASE_SILK }}
          className="text-[11px] font-medium tracking-[0.22em] text-[#403A36]/80 uppercase"
        >
          {WEDDING_DATA.hero.subtitle[lang]}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: prefersReduced ? 0 : 14 }}
          animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0 }}
          transition={{ duration: 0.95, delay: 0.3, ease: EASE_SILK }}
          className="font-display mt-3 text-[44px] font-normal leading-[1.08] tracking-[0.01em] text-[#143A6B] md:text-[48px]"
        >
          {lang === 'mr' ? (
            <>
              {WEDDING_DATA.hero.brideFirst.mr}{' '}
              <span className="text-[32px] italic text-[#B99A62]">आणि</span>{' '}
              {WEDDING_DATA.hero.groomFirst.mr}
            </>
          ) : (
            <>
              {WEDDING_DATA.hero.brideFirst.en}{' '}
              <span className="italic text-[#B99A62]">&amp;</span>{' '}
              {WEDDING_DATA.hero.groomFirst.en}
            </>
          )}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isRevealed ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.85, delay: 0.5, ease: EASE_SILK }}
          className="mt-4 flex items-center gap-3"
        >
          <span className="h-[1px] w-8 bg-[#B99A62]/60" aria-hidden="true" />
          <span className="text-[11px] font-medium tracking-[0.16em] text-[#403A36] uppercase">
            {WEDDING_DATA.hero.dateLocation[lang]}
          </span>
          <span className="h-[1px] w-8 bg-[#B99A62]/60" aria-hidden="true" />
        </motion.div>
      </motion.div>

      {/* Gradual Soft Bottom Crossfade into #FDF6EC Warm Ivory Canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-b from-transparent via-[#FDF6EC]/65 to-[#FDF6EC]"
      />
    </section>
  );
}
