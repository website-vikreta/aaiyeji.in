import { CalendarPlus, Clock, MapPin } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { downloadEventIcs } from "../utils/calendar";
import { Reveal } from "../components/Reveal";

export function CelebrationTimeline() {
  return (
    <section
      id="celebration"
      className="relative overflow-hidden bg-kerala-ivory py-24 text-kerala-ink md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal className="text-center">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-kerala-backwater">
            The Celebration
          </p>
          <h2
            className="mt-2 font-serif font-normal text-kerala-ink"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
          >
            Moments We’ll Share
          </h2>
        </Reveal>

        {/* Vertical Timeline with Individual Visual Identities */}
        <div className="relative mt-16 space-y-20 before:absolute before:left-4 before:top-0 before:hidden before:h-full before:w-px before:bg-kerala-champagne/70 md:before:left-1/2 md:before:block">
          {weddingConfig.events.map((ev, idx) => {
            const isEven = idx % 2 === 0;

            return (
              <Reveal
                key={ev.id}
                className="relative grid items-center gap-8 md:grid-cols-12 md:gap-12"
              >
                {/* Center timeline dot */}
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 hidden h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-kerala-ivory bg-kerala-backwater md:block"
                />

                {/* Photograph */}
                <div
                  className={`overflow-hidden rounded-2xl shadow-lg ${
                    isEven ? "md:col-span-6" : "md:order-2 md:col-span-6"
                  }`}
                >
                  <img
                    src={ev.image}
                    alt={`${ev.title} — ${ev.subtitle}`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
                  />
                </div>

                {/* Editorial Event Chapter */}
                <div
                  className={`rounded-3xl p-7 sm:p-9 ${ev.themeClass} ${
                    isEven ? "md:col-span-6" : "md:order-1 md:col-span-6"
                  }`}
                >
                  <p className="font-script text-3xl text-kerala-backwater">
                    {ev.subtitle}
                  </p>
                  <h3 className="mt-1 font-serif text-3xl font-medium text-kerala-ink sm:text-4xl">
                    {ev.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-kerala-ink/80 sm:text-base">
                    {ev.description}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-kerala-champagne/60 pt-4 font-sans text-sm text-kerala-backwater">
                    <p className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 shrink-0" />
                      <span>
                        {ev.dateDisplay} · {ev.time}
                      </span>
                    </p>
                    <p className="flex items-center gap-2.5">
                      <MapPin className="h-4 w-4 shrink-0" />
                      <span>{ev.venue}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      downloadEventIcs(ev, weddingConfig.couple.displayNames)
                    }
                    className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-kerala-backwater/40 bg-kerala-ivory/80 px-5 py-2 font-sans text-xs font-medium uppercase tracking-[0.18em] text-kerala-backwater transition-colors hover:bg-kerala-backwater hover:text-kerala-ivory"
                  >
                    <CalendarPlus className="h-4 w-4" />
                    <span>Add to Calendar</span>
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
