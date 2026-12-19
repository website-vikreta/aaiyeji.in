import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { WEDDING_DATA, type Language } from '../data/weddingData';
import { EASE_SILK } from '../lib/motion';

interface IntroGateProps {
  lang: Language;
  onOpen: () => void;
}

export function IntroGate({ lang, onOpen }: IntroGateProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Invitation Cover"
      onClick={onOpen}
      initial={{ opacity: 1 }}
      exit={
        prefersReduced
          ? { opacity: 0, transition: { duration: 0.5 } }
          : {
              opacity: 0,
              transition: { duration: 1.0, ease: EASE_SILK },
            }
      }
      className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center bg-[#FDF6EC]"
    >
      <div className="relative flex h-[100svh] w-full max-w-[430px] flex-col items-center justify-between overflow-hidden bg-[#FDF6EC] md:border-x md:border-[#B99A62]/20 md:shadow-[0_24px_80px_rgba(20,58,107,0.08)]">
        {/* Full-Bleed Watercolor Cover — Gently Scales & Dissolves on Exit */}
        <motion.img
          src={WEDDING_DATA.illustrations.introCover}
          alt="Mahadev and Parvati hands holding a pink lotus"
          loading="eager"
          decoding="sync"
          initial={{ scale: 1 }}
          exit={
            prefersReduced
              ? { opacity: 0 }
              : { scale: 1.05, opacity: 0 }
          }
          transition={{ duration: 0.95, ease: EASE_SILK }}
          className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover object-center will-change-transform"
        />

        {/* Upper Composition: Couple Names + Very Small Ornamental Floral Divider */}
        <motion.div
          initial={{ opacity: 0, y: prefersReduced ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: prefersReduced ? 0 : -10 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE_SILK }}
          className="relative z-10 flex w-full flex-col items-center px-6 pt-16 text-center"
        >
          <p className="text-[10.5px] font-medium tracking-[0.28em] text-[#B99A62]">
            {WEDDING_DATA.intro.mantra[lang]}
          </p>

          <h1 className="font-display mt-3 text-[38px] font-normal leading-tight tracking-[0.01em] text-[#143A6B]">
            {lang === 'mr' ? (
              <>
                {WEDDING_DATA.hero.brideFirst.mr}{' '}
                <span className="text-[26px] italic text-[#B99A62]">आणि</span>{' '}
                {WEDDING_DATA.hero.groomFirst.mr}
              </>
            ) : (
              <>
                {WEDDING_DATA.hero.brideFirst.en}{' '}
                <span className="italic text-[#B99A62]">&amp;</span>{' '}
                {WEDDING_DATA.hero.groomFirst.en}
              </>
            )}
          </h1>

          {/* Very Small Ornamental Floral Divider */}
          <img
            src={WEDDING_DATA.illustrations.dividerTrishul}
            alt=""
            aria-hidden="true"
            className="mt-2.5 h-auto w-28 object-contain opacity-85"
          />
        </motion.div>

        {/* Center: Completely Open & Unobstructed */}
        <div className="flex-1" aria-hidden="true" />

        {/* Subtle Lotus Petals drifting gently during cover exit */}
        {!prefersReduced && (
          <>
            <motion.img
              src={WEDDING_DATA.illustrations.lotusPetalSingle}
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, x: -12, y: 0, rotate: -10 }}
              exit={{ opacity: 0.75, x: 26, y: 24, rotate: 18 }}
              transition={{ duration: 0.9, ease: EASE_SILK }}
              className="pointer-events-none absolute top-[32%] left-8 z-20 h-8 w-11 object-contain"
            />
            <motion.img
              src={WEDDING_DATA.illustrations.lotusPetalsCluster}
              alt=""
              aria-hidden="true"
              initial={{ opacity: 0, x: 12, y: 0, rotate: 8 }}
              exit={{ opacity: 0.75, x: -24, y: 28, rotate: -14 }}
              transition={{ duration: 0.9, ease: EASE_SILK }}
              className="pointer-events-none absolute top-[44%] right-7 z-20 h-10 w-14 object-contain"
            />
          </>
        )}

        {/* Bottom: Spacious "TAP TO BEGIN" + Subtle Animated Downward Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: EASE_SILK }}
          className="relative z-10 flex flex-col items-center gap-2 pb-12 text-center"
        >
          <span className="text-[11px] font-medium tracking-[0.28em] text-[#143A6B] uppercase">
            {WEDDING_DATA.intro.cta[lang]}
          </span>
          <motion.span
            aria-hidden="true"
            animate={prefersReduced ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="text-[#B99A62]"
          >
            <ChevronDown className="h-4 w-4" strokeWidth={1.6} />
          </motion.span>
        </motion.div>
      </div>
    </motion.div>
  );
}
