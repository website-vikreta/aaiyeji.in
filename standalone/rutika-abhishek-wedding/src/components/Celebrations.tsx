import { m, useReducedMotion } from 'framer-motion';
import { wedding, type WeddingEvent } from '../data/wedding';
import { EventCard } from './EventCard';
import { GoldRule } from './Ornaments';
import { Dancer, Dhol, SacredFire } from './WeddingMotifs';
import { PhotoMoment } from './PhotoMoment';

const c = wedding.copy.celebrations;
const EASE = [0.22, 1, 0.36, 1] as const;

function FairyLights() {
  return (
    <svg
      viewBox="0 0 1200 170"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 top-0 h-28 w-full opacity-90"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M0 92C150 38 300 34 420 76c120 42 230 44 340 4 110-40 250-44 440 18"
        stroke="rgba(226,195,122,.35)"
        strokeWidth="1.1"
      />
      {Array.from({ length: 22 }, (_, index) => {
        const x = 24 + index * 55;
        const y = 76 + Math.sin(index * 0.62) * 34;
        return (
          <g key={index} className="fairy-bulb" style={{ animationDelay: `${(index % 7) * 0.42}s` }}>
            <circle cx={x} cy={y} r="9" fill="rgba(246,231,200,.08)" />
            <circle cx={x} cy={y} r="2.6" fill="#F6E7C8" />
            <circle cx={x} cy={y} r="5.2" fill="rgba(226,195,122,.25)" />
          </g>
        );
      })}
    </svg>
  );
}

export function Celebrations({
  onAddToCalendar,
}: {
  onAddToCalendar: (event: WeddingEvent) => void;
}) {
  const reduced = useReducedMotion();

  return (
    <section data-testid="celebrations" className="relative bg-maroon-dark">
      <div className="relative">
        <PhotoMoment src={wedding.images.aisleLights} alt={c.altArt} focus="50% 60%">
          <p className="caps text-[11px] font-semibold tracking-[0.26em] text-gold-light">{c.eyebrow}</p>
          <h2 className="script mt-2 text-[clamp(48px,13vw,64px)] leading-none text-cream [text-shadow:0_3px_30px_rgba(26,4,12,.8)]">
            {c.title}
          </h2>
          <p className="mx-auto mt-2 max-w-[340px] font-display text-[19px] italic leading-relaxed text-cream/90">
            {c.intro}
          </p>
        </PhotoMoment>
        {!reduced && <FairyLights />}
      </div>

      <div className="relative z-10 px-4 pb-24">
        <m.div
          className="flex justify-center text-gold-light"
          initial={reduced ? undefined : { opacity: 0, scale: 0.94 }}
          whileInView={reduced ? undefined : { opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.75, ease: EASE }}
        >
          <div className="pointer-events-none inline-flex items-center gap-3 rounded-full border border-gold-light/30 bg-maroon/60 px-4 py-2">
            <Dhol className="h-9 w-11" />
            <GoldRule className="w-6" shimmer={false} />
            <SacredFire className="h-10 w-10" />
            <GoldRule className="w-6" shimmer={false} />
            <Dancer className="h-10 w-7" />
          </div>
        </m.div>

        <div className="mt-8 flex flex-col gap-4">
          {wedding.events.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} onAdd={onAddToCalendar} />
          ))}
        </div>
      </div>
    </section>
  );
}
