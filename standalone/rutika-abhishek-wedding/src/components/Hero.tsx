import { useRef } from 'react';
import { m, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { wedding } from '../data/wedding';
import { Petals } from './Petals';
import { Monogram } from './Monogram';
import { DateLockup } from './DateLockup';

const c = wedding.copy.hero;
const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { amount: 0.12 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -42]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0]);

  const rise = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.85, ease: EASE, delay },
        };

  return (
    <section
      ref={ref}
      data-testid="hero"
      className="relative flex min-h-[100svh] overflow-hidden bg-maroon-dark"
    >
      <m.div
        className="absolute inset-0 will-change-transform"
        style={reduced ? undefined : { y: imageY, scale: imageScale }}
      >
        <img
          src={wedding.images.mandapArch}
          alt={c.alt}
          data-testid="hero-arch"
          width="1290"
          height="1935"
          fetchPriority="high"
          decoding="async"
          className="ken-burns h-full w-full object-cover object-[50%_40%]"
        />
      </m.div>

      {/* Only the lower half is shaded, so the mandap stays the hero. */}
      <div className="pointer-events-none absolute inset-0 hero-cinematic" aria-hidden="true" />

      {/* Soft rounded frame. */}
      <div
        className="pointer-events-none absolute inset-3 z-10 rounded-[28px] border border-gold-light/45"
        aria-hidden="true"
      />

      <Petals count={6} active={inView} className="z-[2]" />

      <m.div
        className="relative z-10 flex min-h-[100svh] w-full flex-col items-center justify-end px-7 pb-20 pt-28 text-center"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <m.div className="mb-4 text-gold-light" {...rise(0.15)}>
          <Monogram className="h-12 w-14 drop-shadow-[0_2px_12px_rgba(26,4,12,.6)]" />
        </m.div>

        <m.p
          className="caps text-[11px] font-semibold tracking-[0.26em] text-cream/90"
          {...rise(0.25)}
        >
          {c.kicker}
        </m.p>

        <h1 className="name-script mt-2 text-[clamp(64px,19vw,92px)] leading-[0.82] text-cream drop-shadow-[0_4px_30px_rgba(26,4,12,.6)]">
          {c.nameLines.map((line, index) => (
            <span key={line} className="block overflow-hidden pb-2">
              <m.span
                className="block"
                initial={reduced ? undefined : { y: '115%' }}
                animate={reduced ? undefined : { y: '0%' }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.38 + index * 0.13 }}
              >
                {line}
              </m.span>
            </span>
          ))}
        </h1>

        <m.div className="mt-6" {...rise(0.8)}>
          <DateLockup tone="dark" />
        </m.div>

        <m.p
          className="caps mt-4 text-[11px] font-semibold tracking-[0.2em] text-cream/90"
          {...rise(0.9)}
        >
          {c.venue}
        </m.p>

        <m.a
          href="#invitation"
          className="mt-7 inline-flex min-h-[46px] items-center gap-3 rounded-full border border-gold-light/55 bg-maroon-dark/35 px-6 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-cream backdrop-blur-sm"
          {...rise(1)}
        >
          <span>{c.scroll}</span>
          <span className="relative block h-5 w-px overflow-hidden rounded-full bg-gold-light/30" aria-hidden="true">
            <span className="scroll-cue absolute inset-x-0 top-0 block h-5 bg-gold-light" />
          </span>
        </m.a>
      </m.div>
    </section>
  );
}
