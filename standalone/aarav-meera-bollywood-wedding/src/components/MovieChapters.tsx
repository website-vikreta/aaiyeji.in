"use client";

import { CalendarPlus, Clock, MapPin, Sparkles } from "lucide-react";
import { premiereData } from "@/data/wedding";
import { downloadPremiereICS } from "@/lib/calendar";
import { CreditReveal } from "./CreditReveal";

/**
 * The Wedding Events — Four Individual Movie-Poster Chapters
 */
export function MovieChapters() {
  return (
    <section id="events" className="relative bg-cinema py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-condensed text-[11px] uppercase tracking-[0.42em] text-gold">
            Now Showing · Four Chapters
          </p>
          <CreditReveal>
            <h2 className="marquee-gold-text mt-3 font-serif text-5xl font-semibold sm:text-6xl">
              The Wedding Events
            </h2>
          </CreditReveal>
          <div className="gold-rule mx-auto mt-6 max-w-xs" />
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {premiereData.events.map((ev) => (
            <article
              key={ev.id}
              className="group relative flex flex-col overflow-hidden border border-gold/30 bg-burgundy-dark shadow-[0_28px_70px_-24px_rgba(0,0,0,0.88)] transition duration-500 hover:border-gold/75"
            >
              {/* Poster Artwork Area */}
              <div className="relative aspect-[16/11] w-full overflow-hidden">
                <img
                  src={ev.image}
                  alt={ev.imageAlt}
                  loading="lazy"
                  className={`h-full w-full object-cover object-[center_28%] transition duration-700 group-hover:scale-[1.06] ${ev.posterFilter}`}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{ background: ev.posterOverlay }}
                />

                {/* Top Poster Header */}
                <div className="absolute inset-x-0 top-0 flex items-center justify-between p-5 font-condensed text-[10px] uppercase tracking-[0.32em] text-champagne">
                  <span>{ev.reelNo}</span>
                  <span style={{ color: ev.accentColor }}>{ev.tagline}</span>
                </div>

                {/* Big Movie Poster Title */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <h3 className="font-serif text-5xl font-semibold tracking-tight text-ivory sm:text-6xl">
                    {ev.title}
                  </h3>
                  <p
                    className="mt-1 font-condensed text-xs uppercase tracking-[0.32em]"
                    style={{ color: ev.accentColor }}
                  >
                    {ev.tagline}
                  </p>
                </div>
              </div>

              {/* Billing Block Details */}
              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <p className="font-sans text-sm leading-[1.78] text-champagne/85">
                    {ev.description}
                  </p>

                  <dl className="mt-6 space-y-2.5 border-t border-gold/20 pt-5 font-condensed text-xs tracking-[0.12em] text-ivory/85">
                    <div className="flex items-center gap-3">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-gold" />
                      <span>
                        {ev.date} · {ev.time}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className="h-3.5 w-3.5 shrink-0 text-gold" />
                      <span>
                        {ev.venue} · {premiereData.venue.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-gold" />
                      <span>{ev.dressCode}</span>
                    </div>
                  </dl>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-gold/20 pt-5">
                  <button
                    type="button"
                    onClick={() => downloadPremiereICS(ev)}
                    className="inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-2 font-condensed text-[11px] uppercase tracking-[0.22em] text-champagne transition hover:bg-gold hover:text-cinema"
                  >
                    <CalendarPlus className="h-3.5 w-3.5" />
                    <span>Save Date</span>
                  </button>
                  <a
                    href="#rsvp"
                    className="cinema-link font-condensed text-[11px] uppercase tracking-[0.24em] text-gold"
                  >
                    Reserve Seat
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
