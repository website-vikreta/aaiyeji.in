import { wedding } from '../data/wedding';

/**
 * The wedding date as the page's loudest typographic moment:
 * weekday · big day numeral · month & year, inside a soft pill.
 */
export function DateLockup({ tone = 'dark' }: { tone?: 'dark' | 'light' }) {
  const d = wedding.date;
  const dark = tone === 'dark';

  return (
    <div
      className={`inline-flex items-center gap-4 rounded-[24px] border px-6 py-3 ${
        dark
          ? 'border-gold-light/60 bg-maroon-dark/45 text-cream backdrop-blur-sm'
          : 'border-gold/60 bg-maroon text-cream'
      }`}
      data-testid="date-lockup"
    >
      <span className="caps text-[11px] font-semibold tracking-[0.22em] text-gold-light">
        {d.weekday}
      </span>
      <span className="h-10 w-px rounded-full bg-gold-light/50" aria-hidden="true" />
      <span className="font-display text-[54px] font-semibold leading-none text-cream">{d.day}</span>
      <span className="h-10 w-px rounded-full bg-gold-light/50" aria-hidden="true" />
      <span className="flex flex-col items-start leading-tight">
        <span className="caps text-[13px] font-semibold tracking-[0.2em] text-gold-light">{d.month}</span>
        <span className="font-display text-[20px] font-semibold text-cream">{d.year}</span>
      </span>
    </div>
  );
}
