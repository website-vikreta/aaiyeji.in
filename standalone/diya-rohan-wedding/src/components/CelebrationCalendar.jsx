import { CalendarPlus, Clock, MapPin } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { downloadEventIcs } from "../utils/calendar";
import { SideOrnament } from "./SideOrnament";

export function CelebrationCalendar() {
  return (
    <section
      id="celebrations"
      className="relative overflow-hidden bg-garden-ivory py-24 text-garden-charcoal md:py-32"
    >
      <SideOrnament chapter="03" label="THE CELEBRATION" />

      <div className="mx-auto max-w-5xl px-6 sm:px-10">
        <div className="text-center">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-garden-olive">
            A Botanical Calendar
          </p>
          <h2
            className="mt-2 font-headline font-normal text-garden-charcoal"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
          >
            The Celebrations
          </h2>
        </div>

        {/* Distinct pastel event chapters */}
        <div className="mt-16 space-y-12">
          {weddingConfig.celebrations.map((ev, idx) => {
            const isWedding = idx === 3;
            const alignClass =
              idx % 2 === 0 ? "md:mr-14" : "md:ml-14";

            return (
              <article
                key={ev.id}
                className={`relative overflow-hidden border border-garden-dusty/45 p-8 sm:p-11 ${ev.paletteBg} ${alignClass} ${
                  isWedding ? "rounded-t-[160px] rounded-b-2xl" : "rounded-2xl"
                }`}
              >
                {isWedding && (
                  <img
                    src={weddingConfig.assets.floralCorners}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] object-contain opacity-35 mix-blend-multiply"
                  />
                )}

                <div className="relative z-10 grid items-center gap-6 md:grid-cols-12">
                  <div className="md:col-span-7">
                    <p className="font-script text-3xl text-garden-olive">
                      {ev.subtitle}
                    </p>
                    <h3 className="mt-1 font-serif text-3xl font-medium text-garden-charcoal sm:text-4xl">
                      {ev.name}
                    </h3>
                    <p className="mt-3 font-sans text-sm leading-relaxed text-garden-charcoal/80 sm:text-base">
                      {ev.description}
                    </p>
                    {ev.dressCode && (
                      <p className="mt-3 font-serif text-sm italic text-garden-olive">
                        Attire: {ev.dressCode}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2.5 border-t border-garden-dusty/40 pt-4 font-sans text-sm md:col-span-5 md:border-l md:border-t-0 md:pl-7 md:pt-0">
                    <p className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 shrink-0 text-garden-olive" />
                      <span>
                        {ev.dateDisplay} · {ev.time}
                      </span>
                    </p>
                    <p className="flex items-start gap-2.5">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-garden-olive" />
                      <span>
                        {ev.venue}, {ev.address}
                      </span>
                    </p>

                    <div className="flex flex-wrap gap-3 pt-3">
                      <button
                        type="button"
                        onClick={() =>
                          downloadEventIcs(ev, weddingConfig.couple.displayNames)
                        }
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-garden-olive/60 bg-garden-ivory/80 px-4 py-2 font-sans text-xs font-medium uppercase tracking-[0.16em] text-garden-charcoal transition-colors hover:bg-garden-olive hover:text-garden-ivory"
                      >
                        <CalendarPlus className="h-3.5 w-3.5" />
                        <span>Add to Calendar</span>
                      </button>

                      {ev.mapsUrl && (
                        <a
                          href={ev.mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-garden-dusty px-4 py-2 font-sans text-xs font-medium uppercase tracking-[0.16em] text-garden-charcoal hover:bg-garden-ivory"
                        >
                          Directions
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
