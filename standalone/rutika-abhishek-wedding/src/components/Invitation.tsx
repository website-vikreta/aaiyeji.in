import type { ReactNode } from 'react';
import { m, useReducedMotion } from 'framer-motion';
import { wedding } from '../data/wedding';
import { GoldRule } from './Ornaments';
import { GaneshMark, KalashCoconut } from './WeddingMotifs';
import { ScrollDrop } from './ScrollDrop';
import { PhotoMoment } from './PhotoMoment';
import { DateLockup } from './DateLockup';

const c = wedding.copy.invitation;
function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <ScrollDrop className={className} from={-30 - delay * 26}>
      {children}
    </ScrollDrop>
  );
}

export function Invitation() {
  const reduced = useReducedMotion();

  return (
    <section data-testid="invitation" id="invitation" className="relative bg-maroon-dark">
      <PhotoMoment src={wedding.images.mehndiMarigold} alt={c.altKalash} focus="50% 45%">
        <p className="caps text-[11px] font-semibold tracking-[0.26em] text-cream">{c.sectionEyebrow}</p>
        <GoldRule className="mx-auto mt-3 w-20" />
      </PhotoMoment>

      <div className="relative z-10 -mt-6 px-4 pb-24">
        <div className="relative mx-auto w-full">
          <ScrollDrop
            from={52}
            offset={['start 0.98', 'start 0.35']}
            className="parchment paper-grain relative overflow-hidden rounded-[28px] px-6 pb-10 pt-14 shadow-[0_40px_100px_-42px_rgba(26,4,12,.95)]"
          >
                        <img
              src={wedding.images.cornerFlourish}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-3 h-14 w-14 opacity-70"
            />
            <img
              src={wedding.images.cornerFlourish}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-3 h-14 w-14 -scale-x-100 opacity-70"
            />
            <img
              src={wedding.images.cornerFlourish}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 h-14 w-14 -scale-y-100 opacity-70"
            />
            <img
              src={wedding.images.cornerFlourish}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 right-3 h-14 w-14 -scale-100 opacity-70"
            />

            <div className="relative z-10 text-center">
              <Reveal>
                <div className="mx-auto mb-1 h-10 w-10 text-gold/90">
                  <GaneshMark className="h-full w-full" />
                </div>
                {wedding.copy.showDecorativeLine && (
                  <p className="script text-[32px] leading-none text-maroon/90">
                    {wedding.copy.decorativeLine}
                  </p>
                )}
                <img
                  src={wedding.images.lotusDivider}
                  alt=""
                  aria-hidden="true"
                  className="mx-auto mt-2 w-40 opacity-90"
                />
              </Reveal>

              <Reveal delay={0.08}>
                <p className="shimmer-text script mt-1 text-[clamp(42px,10vw,58px)] leading-[1.05] text-maroon">
                  {c.welcome}
                </p>
                <p className="caps mt-2 text-[11px] font-semibold tracking-[0.2em] text-charcoal/85">
                  {c.eyebrow}
                </p>
              </Reveal>

              <Reveal delay={0.14}>
                <p className="mt-7 font-display text-[21px] font-semibold italic leading-snug text-maroon/90">
                  {c.salutation}
                </p>
                <p className="caps mt-3 text-[11px] font-semibold leading-relaxed text-charcoal/90">
                  {c.blessing}
                </p>
                <p className="mt-3 text-balance font-display text-[27px] font-semibold italic leading-tight text-maroon">
                  {c.hosts}
                </p>
                <p className="mx-auto mt-4 max-w-[420px] text-[15px] font-medium leading-relaxed text-charcoal/95">
                  {c.request}
                </p>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-7 grid items-center gap-3">
                  <div>
                    <p className="name-script text-[58px] leading-[0.88] text-maroon">
                      {c.bride}
                    </p>
                    <p className="mt-1 text-[13px] font-medium leading-relaxed text-charcoal/95">
                      {c.brideParents}
                    </p>
                  </div>

                  <div className="flex items-center justify-center gap-2">
                    <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
                    <p className="caps text-[10px] font-semibold text-charcoal/85">{c.with}</p>
                    <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
                  </div>

                  <div>
                    <p className="name-script text-[58px] leading-[0.88] text-maroon">
                      {c.groom}
                    </p>
                    <p className="mt-1 text-[13px] font-medium leading-relaxed text-charcoal/95">
                      {c.groomParents}
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.26}>
                <div className="mt-8 flex justify-center">
                  <DateLockup tone="light" />
                </div>

                <ScrollDrop className="mx-auto mt-6 w-10 text-gold/85" from={-18}>
                  <m.div
                    animate={reduced ? undefined : { y: [0, -5, 0] }}
                    transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    <KalashCoconut className="h-auto w-full" />
                  </m.div>
                </ScrollDrop>

                <GoldRule className="mx-auto mt-5 w-24" />
                <p className="mt-4 text-[12px] font-medium italic text-charcoal/80">{c.note}</p>
              </Reveal>
            </div>
          </ScrollDrop>
        </div>
      </div>
    </section>
  );
}
