import { useRef } from 'react';
import { m, useReducedMotion, useScroll, useTransform, type Variants } from 'framer-motion';
import { PhotoMoment } from './PhotoMoment';
import { DateLockup } from './DateLockup';
import { wedding } from '../data/wedding';
import { whatsappUrl } from '../lib/calendar';
import { ArrowRight, VenuePin } from './LineIcons';
import { GoldRule, MonogramSeal } from './Ornaments';
import { PaperPanel } from './PaperPanel';
import { Monogram } from './Monogram';
import { Diya } from './WeddingMotifs';

const v = wedding.copy.venue;
const closing = wedding.copy.closing;
const credit = wedding.copy.credit;
const EASE = [0.22, 1, 0.36, 1] as const;

const STAGGER: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};

const RISE: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

export function VenueClose() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const diyaY = useTransform(scrollYProgress, [0.5, 1], [0, 12]);

  return (
    <section ref={ref} data-testid="venue" className="relative bg-cream">
      {/* ------------------------------------------------------------ VENUE */}
      <div className="relative bg-maroon-dark">
        <PhotoMoment src={wedding.images.marigold} alt={v.altLamp} focus="50% 50%">
          <Monogram className="mx-auto h-12 w-14 text-gold-light drop-shadow-[0_2px_10px_rgba(26,4,12,.5)]" />
          <p className="caps mt-2 text-[11px] font-semibold tracking-[0.26em] text-cream">{v.eyebrow}</p>
        </PhotoMoment>

        <div className="relative z-10 -mt-6 px-4 pb-20">
          <m.div
            initial={reduced ? undefined : { opacity: 0, y: 30 }}
            whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1, ease: EASE }}
            className="mx-auto"
          >
            <PaperPanel className="relative overflow-hidden rounded-[28px] px-7 py-10 text-center shadow-[0_40px_100px_-42px_rgba(26,4,12,.95)]">
              <img
                src={wedding.images.cornerFlourish}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-3 h-12 w-12 opacity-65"
              />
              <img
                src={wedding.images.cornerFlourish}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute bottom-3 right-3 h-12 w-12 -scale-100 opacity-65"
              />

              <div className="relative z-10">
                <div className="flex items-center justify-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-gold/50 bg-ivory/65 text-maroon shadow-[inset_0_0_0_4px_rgba(251,243,226,.55)]">
                    <VenuePin className="h-5 w-5" />
                  </span>
                  <p className="caps text-[11px] font-semibold tracking-[0.24em] text-charcoal/85">
                    {v.eyebrow}
                  </p>
                </div>

                <img
                  src={wedding.images.lotusDivider}
                  alt=""
                  aria-hidden="true"
                  className="mx-auto mt-4 w-40 opacity-90"
                />
                <h2 className="mt-4 text-balance font-display text-[31px] italic leading-tight text-maroon">
                  {v.name}
                </h2>
                <p className="caps mt-2 text-[11px] font-semibold text-charcoal/85">
                  {v.region}
                </p>
                <p className="mx-auto mt-4 max-w-[360px] text-[14px] font-medium leading-relaxed text-charcoal/90">
                  {v.invite}
                </p>
                <GoldRule className="mx-auto mt-6 w-24" />
                <a
                  href={wedding.venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="view-location"
                  className="group mt-6 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-maroon px-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream shadow-[0_16px_30px_-16px_rgba(74,10,32,.9)] ring-1 ring-gold/0 transition-[transform,box-shadow,ring-color] duration-300 hover:scale-[1.02] hover:ring-gold/50"
                >
                  {v.button}
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </a>
              </div>
            </PaperPanel>
          </m.div>

          <m.p
            className="mx-auto mt-8 max-w-[430px] text-center text-[12px] font-medium italic leading-relaxed text-cream/90"
            initial={reduced ? undefined : { opacity: 0 }}
            whileInView={reduced ? undefined : { opacity: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            {closing.note}
          </m.p>
        </div>
      </div>

      {/* ---------------------------------------------------------- CLOSING */}
      <PhotoMoment src={wedding.images.roseWall} alt={closing.alt} focus="50% 50%" fadeTo="#f6e7c8" />
      <div
        data-testid="closing"
        className="relative flex flex-col items-center overflow-hidden px-5 pb-24 pt-2"
      >
        <m.div
          className="pointer-events-none absolute bottom-4 left-6 w-10 text-gold/80"
          style={reduced ? undefined : { y: diyaY }}
        >
          <Diya className="flame-flicker h-auto w-full" />
        </m.div>
        <m.div
          className="pointer-events-none absolute bottom-4 right-6 w-10 -scale-x-100 text-gold/80"
          style={reduced ? undefined : { y: diyaY }}
        >
          <Diya className="flame-flicker h-auto w-full" />
        </m.div>

        <m.div
          variants={STAGGER}
          initial={reduced ? undefined : 'hidden'}
          whileInView={reduced ? undefined : 'show'}
          viewport={{ once: true, amount: 0.25 }}
          className="relative z-10 mx-auto flex w-full max-w-[760px] flex-col items-center text-center"
        >
          <m.div variants={RISE} className="mb-5 flex items-center justify-center gap-4">
            <span className="h-px w-8 bg-maroon/35" aria-hidden="true" />
            <MonogramSeal className="scale-90" />
            <span className="h-px w-8 bg-maroon/35" aria-hidden="true" />
          </m.div>

          <m.p
            variants={RISE}
            className="caps text-[12px] font-semibold tracking-[0.28em] text-maroon"
          >
            {closing.eyebrow}
          </m.p>

          <m.p
            variants={RISE}
            className="mt-4 text-balance font-display text-[30px] font-medium italic leading-snug text-charcoal"
          >
            {closing.line}
          </m.p>

          <m.div variants={RISE} className="mt-5 w-full">
            <GoldRule className="mx-auto w-24" shimmer={false} />
            <p className="name-script mt-3 text-[clamp(58px,12vw,90px)] leading-[0.92] text-maroon drop-shadow-[0_2px_18px_rgba(246,231,200,.5)]">
              {v.names}
            </p>
            <div className="mt-5">
              <DateLockup tone="light" />
            </div>
          </m.div>

          <m.p
            variants={RISE}
            className="mt-5 max-w-[430px] text-[14px] font-medium leading-relaxed text-charcoal/85"
          >
            {closing.note}
          </m.p>

          {wedding.rsvp.number && (
            <m.a
              variants={RISE}
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="rsvp"
              className="caps mt-7 inline-flex min-h-[44px] items-center border-b border-gold/70 px-1 text-[12px] font-semibold text-maroon"
            >
              {wedding.copy.rsvp.label}
            </m.a>
          )}

          <m.div variants={RISE} className="mt-9 flex flex-col items-center">
            <Monogram className="h-14 w-16 text-maroon/80" />
            <div className="mt-3 h-px w-20 bg-gold/60" aria-hidden="true" />
            <p className="caps mt-5 text-[11px] font-semibold leading-relaxed text-charcoal/90">
              {v.footer}
            </p>
          </m.div>
        </m.div>
      </div>

      {/* ----------------------------------------------------------- FOOTER */}
      <footer className="maroon-pattern relative overflow-hidden border-t border-gold/50 px-6 py-8">
        <span
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
          aria-hidden="true"
        />
        <m.div
          className="pointer-events-none absolute bottom-1 left-6 w-9 text-gold-light opacity-70"
          style={reduced ? undefined : { y: diyaY }}
        >
          <Diya className="h-auto w-full" />
        </m.div>
        <m.div
          className="pointer-events-none absolute bottom-1 right-6 w-9 -scale-x-100 text-gold-light opacity-70"
          style={reduced ? undefined : { y: diyaY }}
        >
          <Diya className="h-auto w-full" />
        </m.div>
        <div className="relative z-10 mx-auto flex max-w-content flex-col items-center text-center">
          <Monogram className="h-11 w-12 text-gold-light" />
          <span className="mx-auto my-2 block h-1 w-1 rotate-45 border border-gold/60" aria-hidden="true" />
          <p className="caps text-[10px] font-semibold tracking-[0.22em] text-cream/90">
            {wedding.date.display} · {wedding.venue.city}
          </p>
          <span className="mt-4 h-px w-20 bg-gold/35" aria-hidden="true" />
          <p className="mt-3 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-[11px] font-medium tracking-[0.03em] text-cream/70">
            <span>{credit.prefix}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-3.5 w-3.5 fill-red-500">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
            <span>{credit.suffix}</span>
            <a
              href={credit.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gold-light underline-offset-4 transition-colors hover:text-gold hover:underline"
            >
              {credit.label}
            </a>
          </p>
        </div>
      </footer>
    </section>
  );
}
