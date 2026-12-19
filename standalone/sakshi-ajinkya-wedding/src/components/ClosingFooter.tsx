import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { WEDDING_DATA, type Language } from '../data/weddingData';
import { SPRING_SCROLL } from '../lib/motion';

interface ClosingFooterProps {
  lang: Language;
}

const TWINKLE_STARS = [
  { top: '14%', left: '16%', size: 2.2, duration: '3.8s', delay: '0.2s' },
  { top: '18%', left: '78%', size: 2, duration: '4.6s', delay: '1.1s' },
  { top: '24%', left: '30%', size: 2, duration: '5.2s', delay: '0.6s' },
  { top: '16%', left: '62%', size: 2.4, duration: '4.1s', delay: '1.8s' },
  { top: '29%', left: '84%', size: 2, duration: '4.9s', delay: '0.4s' },
  { top: '35%', left: '15%', size: 2.2, duration: '5.5s', delay: '2.1s' },
  { top: '40%', left: '72%', size: 2, duration: '3.6s', delay: '0.9s' },
  { top: '23%', left: '48%', size: 2, duration: '4.7s', delay: '1.5s' },
  { top: '45%', left: '24%', size: 2, duration: '5.8s', delay: '0.3s' },
  { top: '43%', left: '82%', size: 2, duration: '4.3s', delay: '2.4s' },
];

export function ClosingFooter({ lang }: ClosingFooterProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  });
  const smooth = useSpring(scrollYProgress, SPRING_SCROLL);

  const bgScale = useTransform(smooth, [0, 1], [1.05, 1]);
  const contentY = useTransform(smooth, [0, 1], [22, 0]);
  const contentOpacity = useTransform(smooth, [0.15, 0.7], [0.25, 1]);

  return (
    <section
      ref={footerRef}
      className="relative flex min-h-[88svh] w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-[#143A6B] to-[#0E294D] px-7 pt-28 pb-14 text-center text-[#FDF6EC]"
    >
      {/* Gradual Ivory-to-Royal-Shiva-Blue Transition Bridge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-32 bg-gradient-to-b from-[#FDF6EC] via-[#FDF6EC]/45 to-transparent"
      />

      {/* Existing Untouched Mount Kailash Artwork Over Clean Royal Shiva-Blue Sky (No Awning/Arch) */}
      <motion.div
        style={prefersReduced ? undefined : { scale: bgScale }}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <img
          src={WEDDING_DATA.illustrations.footerKailash}
          alt="Mount Kailash beneath a deep royal Shiva-blue sky"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-bottom"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#143A6B]/35 via-transparent to-[#0E294D]/65"
        />
      </motion.div>

      {/* Restrained Golden Stardust */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10"
        >
          {TWINKLE_STARS.map((star, idx) => (
            <span
              key={idx}
              className="animate-star-twinkle absolute rounded-full bg-[#E5C785] shadow-[0_0_5px_rgba(229,199,133,0.7)]"
              style={{
                top: star.top,
                left: star.left,
                width: `${star.size}px`,
                height: `${star.size}px`,
                animationDuration: star.duration,
                animationDelay: star.delay,
              }}
            />
          ))}
        </div>
      )}

      {/* Open Center Celestial Closing Typography — Antique-Gold Trishul as Main Sacred Symbol */}
      <motion.div
        style={
          prefersReduced
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
        className="relative z-20 flex flex-1 flex-col items-center justify-center pt-6 pb-20 will-change-transform"
      >
        {/* Small Refined Antique-Gold Trishul */}
        <img
          src={WEDDING_DATA.illustrations.mahadevTrishul}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="mb-5 h-12 w-8 object-contain opacity-95"
        />

        <p className="font-display mx-auto max-w-[310px] text-[22px] font-normal leading-relaxed italic text-[#FDF6EC]/95">
          “{WEDDING_DATA.footer.blessing[lang]}”
        </p>

        {/* Faint Lotus-Inspired Ornamental Divider */}
        <div className="my-7 flex items-center gap-3" aria-hidden="true">
          <span className="h-[1px] w-10 bg-[#B99A62]/60" />
          <span className="h-1.5 w-1.5 rotate-45 border border-[#B99A62]" />
          <span className="h-[1px] w-10 bg-[#B99A62]/60" />
        </div>

        <p className="font-display text-[32px] font-normal tracking-[0.02em] text-[#FDF6EC]">
          {WEDDING_DATA.footer.couple[lang]}
        </p>

        <p className="mt-3 text-[11px] font-medium tracking-[0.22em] text-[#E5C785] uppercase">
          {WEDDING_DATA.footer.awaitPresence[lang]}
        </p>

        <p className="mt-2 text-xs text-[#FDF6EC]/75">
          {WEDDING_DATA.footer.families[lang]}
        </p>

        {/* Subtle Blooming Lotus Accent */}
        <img
          src={WEDDING_DATA.illustrations.bloomingLotus}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="mt-8 h-12 w-18 object-contain opacity-90"
        />
      </motion.div>
    </section>
  );
}
