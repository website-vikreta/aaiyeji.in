import { CalendarPlus, Clock, MapPin, Sparkles } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { downloadEventIcs } from "../utils/calendar";

const EVENT_THEMES = [
  "bg-royal-ivory text-royal-ink",
  "bg-royal-sage/20 text-royal-ink",
  "bg-royal-wine text-royal-pearl",
  "bg-royal-pearl text-royal-ink",
];

export function EventExperience() {
  return (
    <section id="celebrations" aria-label="The Celebrations">
      <div className="bg-royal-ivory py-16 text-center text-royal-ink">
        <p className="font-label text-[11px] uppercase tracking-[0.3em] text-royal-gold">
          A Royal Gathering
        </p>
        <h2
          className="mt-2 font-serif font-normal"
          style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
        >
          The Celebrations
        </h2>
      </div>

      {weddingConfig.events.map((ev, idx) => {
        const isDark = idx === 2;
        const reversed = idx % 2 === 1;

        return (
          <article
            key={ev.id}
            className={`relative overflow-hidden py-20 md:py-28 ${EVENT_THEMES[idx % EVENT_THEMES.length]}`}
          >
            <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-14">
              <div className={reversed ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"}>
                <div className="overflow-hidden shadow-xl">
                  <img
                    src={ev.image}
                    alt={`${ev.name} — ${ev.subtitle}`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>
              </div>

              <div className={reversed ? "lg:order-1 lg:col-span-5" : "lg:col-span-5"}>
                <p
                  className={`font-label text-[11px] uppercase tracking-[0.28em] ${
                    isDark ? "text-royal-softgold" : "text-royal-gold"
                  }`}
                >
                  {ev.subtitle}
                </p>
                <h3
                  className="mt-2 font-serif font-normal leading-tight"
                  style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}
                >
                  {ev.name}
                </h3>
                <p
                  className={`mt-4 font-sans text-sm leading-relaxed sm:text-base ${
                    isDark ? "text-royal-pearl/85" : "text-royal-ink/80"
                  }`}
                >
                  {ev.description}
                </p>

                <div className="mt-6 space-y-2 border-t border-royal-gold/30 pt-4 font-sans text-sm">
                  <p className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 shrink-0 text-royal-gold" />
                    <span>
                      {ev.dateDisplay} · {ev.time}
                    </span>
                  </p>
                  <p className="flex items-center gap-2.5">
                    <MapPin className="h-4 w-4 shrink-0 text-royal-gold" />
                    <span>{ev.venue}</span>
                  </p>
                  {ev.dressCode && (
                    <p className="flex items-center gap-2.5">
                      <Sparkles className="h-4 w-4 shrink-0 text-royal-gold" />
                      <span>Dress Code: {ev.dressCode}</span>
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    downloadEventIcs(ev, weddingConfig.couple.displayNames)
                  }
                  className={`mt-7 inline-flex min-h-[44px] items-center gap-2 border px-6 py-2.5 font-label text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                    isDark
                      ? "border-royal-softgold text-royal-pearl hover:bg-royal-softgold hover:text-royal-ink"
                      : "border-royal-gold text-royal-ink hover:bg-royal-gold hover:text-royal-pearl"
                  }`}
                >
                  <CalendarPlus className="h-4 w-4" />
                  <span>Add to Calendar</span>
                </button>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}
