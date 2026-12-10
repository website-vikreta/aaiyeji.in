import { CalendarPlus, Clock, MapPin, Sparkles } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { downloadEventCalendar } from "../utils/calendar";
import { OrnamentalDivider } from "../components/OrnamentalDivider";

export function Events() {
  return (
    <section
      id="celebrations"
      className="relative overflow-hidden bg-gradient-to-b from-peshwa-plum via-[#1d1427] to-peshwa-forest py-20 text-peshwa-parchment md:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-peshwa-gold">
            Chapter II · Wedding Celebrations
          </p>
          <h2
            className="mt-3 font-serif font-medium text-peshwa-parchment"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
          >
            Three Chapters of Joy
          </h2>
          <OrnamentalDivider light />
        </div>

        {/* Distinct, non-repetitive alternating event compositions */}
        <div className="mt-16 space-y-24">
          {weddingConfig.events.map((event, idx) => {
            const reversed = idx % 2 === 1;

            return (
              <article
                key={event.id}
                className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                {/* Artwork */}
                <div
                  className={`relative ${
                    reversed ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"
                  }`}
                >
                  <div
                    className={`overflow-hidden border border-peshwa-gold/30 shadow-2xl ${
                      idx === 0
                        ? "rounded-t-[140px] rounded-b-2xl"
                        : idx === 1
                          ? "rounded-2xl"
                          : "rounded-3xl"
                    }`}
                  >
                    <img
                      src={event.image}
                      alt={`${event.name} illustration`}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>

                {/* Editorial Details */}
                <div
                  className={`${
                    reversed
                      ? "lg:order-1 lg:col-span-5 lg:pr-4"
                      : "lg:col-span-5 lg:pl-4"
                  }`}
                >
                  <span className="font-devanagari text-sm text-peshwa-gold">
                    {event.marathiLabel}
                  </span>
                  <h3
                    className="mt-1 font-serif font-medium text-peshwa-parchment"
                    style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
                  >
                    {event.name}
                  </h3>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-peshwa-parchment/80 sm:text-base">
                    {event.description}
                  </p>

                  <dl className="mt-6 space-y-2.5 border-t border-peshwa-gold/25 pt-5 font-sans text-sm">
                    <div className="flex items-center gap-3 text-peshwa-parchment/90">
                      <Clock className="h-4 w-4 shrink-0 text-peshwa-gold" />
                      <span>
                        {event.dateDisplay} · {event.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-peshwa-parchment/90">
                      <MapPin className="h-4 w-4 shrink-0 text-peshwa-gold" />
                      <span>
                        {event.venue}, {event.address}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-peshwa-rose">
                      <Sparkles className="h-4 w-4 shrink-0 text-peshwa-gold" />
                      <span>Dress Code: {event.dressCode}</span>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={() =>
                      downloadEventCalendar(
                        event,
                        weddingConfig.couple.displayNames
                      )
                    }
                    className="mt-7 inline-flex min-h-[44px] items-center gap-2.5 rounded-full border border-peshwa-gold/60 bg-peshwa-forest/60 px-6 py-2.5 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-peshwa-gold transition-colors hover:bg-peshwa-gold hover:text-peshwa-forest"
                  >
                    <CalendarPlus className="h-4 w-4" />
                    <span>Add to Calendar</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
