import { wedding } from '../data/wedding';
import { GoldRule } from './Ornaments';
import { Diya } from './WeddingMotifs';
import { ScrollDrop } from './ScrollDrop';
import { PhotoMoment } from './PhotoMoment';

const c = wedding.copy.union;
const wed = wedding.events[1];

export function Union() {
  return (
    <section data-testid="union" className="maroon-pattern relative">
      <PhotoMoment src={wedding.images.bridalHands} alt={c.alt} focus="55% 50%" fadeTo="#4a0a20">
        <p className="caps text-[11px] font-semibold tracking-[0.26em] text-gold-light">{c.eyebrow}</p>
        <h2 className="script mt-2 text-balance text-[clamp(44px,12vw,60px)] leading-[1] text-cream [text-shadow:0_3px_26px_rgba(26,4,12,.6)]">
          {c.title}
        </h2>
      </PhotoMoment>

      <div className="relative z-10 px-6 pb-24 pt-4 text-center">
        <ScrollDrop from={-26}>
          <p className="mx-auto max-w-[360px] font-display text-[21px] italic leading-relaxed text-cream/90">
            “{c.quote}”
          </p>
        </ScrollDrop>

        <ScrollDrop className="mt-8 flex flex-col items-center gap-5" from={-32}>
          <GoldRule className="w-32" />
          <div className="rounded-[24px] border border-gold/45 bg-maroon-dark/45 px-7 py-5">
            <p className="caps text-[11px] font-semibold tracking-[0.22em] text-gold-light">{c.eyebrow}</p>
            <p className="mt-2 font-display text-[30px] font-semibold leading-tight text-cream">
              {wed.when}
            </p>
            <p className="mt-1 font-display text-[22px] italic text-gold-light">{wed.time}</p>
            <span className="mx-auto my-3 block h-px w-10 rounded-full bg-gold/45" aria-hidden="true" />
            <p className="caps text-[10px] font-semibold leading-relaxed text-cream/85">{c.where}</p>
          </div>
          <div className="flex items-center gap-3 text-gold-light">
            <Diya className="flame-flicker h-10 w-10 opacity-90" />
            <span className="caps text-[10px] font-semibold tracking-[0.2em] text-cream/80">
              {c.caption}
            </span>
          </div>
        </ScrollDrop>
      </div>
    </section>
  );
}
