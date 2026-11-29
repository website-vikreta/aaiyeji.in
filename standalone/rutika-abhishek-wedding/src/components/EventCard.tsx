import { m, useReducedMotion } from 'framer-motion';
import { wedding, type WeddingEvent } from '../data/wedding';
import { LineIcon } from './LineIcons';

const c = wedding.copy.celebrations;
const EASE = [0.22, 1, 0.36, 1] as const;

type EventCardProps = {
  event: WeddingEvent;
  index: number;
  onAdd: (event: WeddingEvent) => void;
};

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

export function EventCard({ event, index, onAdd }: EventCardProps) {
  const reduced = useReducedMotion();
  const day = event.start.slice(8, 10);
  const month = MONTHS[Number(event.start.slice(5, 7)) - 1];
  const weekday = event.when.split(',')[0].slice(0, 3).toUpperCase();

  return (
    <m.article
      initial={reduced ? undefined : { opacity: 0, y: 26 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, ease: EASE, delay: index * 0.1 }}
      data-testid={`event-${event.id}`}
      className="parchment paper-grain flex items-stretch gap-4 rounded-[28px] p-3"
    >
      {/* The date is the hero of every card. */}
      <div className="flex w-[92px] shrink-0 flex-col items-center justify-center rounded-[22px] bg-maroon py-4 text-cream">
        <span className="caps text-[10px] font-semibold tracking-[0.2em] text-gold-light">{weekday}</span>
        <span className="mt-1 font-display text-[46px] font-semibold leading-none">{day}</span>
        <span className="caps mt-1 text-[11px] font-semibold tracking-[0.2em] text-gold-light">{month}</span>
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-center py-2 pr-2">
        <div className="flex items-center gap-2 text-maroon">
          <LineIcon name={event.icon} className="h-6 w-6 shrink-0" />
          <span className="sr-only">{c.iconAlt[event.icon]}</span>
          <h3 className="script text-[34px] leading-none">{event.name}</h3>
        </div>
        <p className="mt-2 font-display text-[22px] font-semibold leading-tight text-maroon">{event.time}</p>
        <button
          type="button"
          onClick={() => onAdd(event)}
          data-testid={`add-${event.id}`}
          className="mt-3 inline-flex min-h-[40px] w-fit items-center rounded-full border border-gold/70 px-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-maroon transition-colors duration-300 hover:bg-maroon hover:text-cream"
        >
          {c.addToCalendar}
        </button>
      </div>
    </m.article>
  );
}
