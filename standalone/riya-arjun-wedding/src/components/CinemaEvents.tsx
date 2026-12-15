"use client";

import Image from "next/image";
import { CalendarPlus, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";
import { downloadEventIcs } from "@/utils/calendar";

export function CinemaEvents() {
  return (
    <section
      className="relative w-full overflow-hidden bg-cinema-black px-5 py-16"
      aria-label="Wedding Events"
    >
      <div className="text-center">
        <p className="font-poppins text-xs uppercase tracking-[0.28em] text-cinema-gold">
          {SITE_CONFIG.eventsSection.overline}
        </p>
        <h2
          className="mt-2 font-bebas tracking-wider text-cinema-cream"
          style={{ fontSize: "clamp(2.1rem, 8vw, 2.8rem)" }}
        >
          {SITE_CONFIG.eventsSection.title}
        </h2>
        <p className="mx-auto mt-2 max-w-[330px] font-playfair text-base italic text-cinema-cream/80">
          {SITE_CONFIG.eventsSection.subtitle}
        </p>
      </div>

      <div className="mt-10 flex flex-col gap-7">
        {SITE_CONFIG.events.map((ev) => {
          const bgImage =
            ev.backgroundKey === "mood"
              ? SITE_CONFIG.images.mood
              : SITE_CONFIG.images.mandap;

          return (
            <article
              key={ev.id}
              className="relative overflow-hidden rounded-2xl border-2 border-cinema-gold/65 bg-cinema-black shadow-[0_14px_36px_rgba(0,0,0,0.75)]"
            >
              {/* Background event photo with dark cinema overlay */}
              <div className="absolute inset-0">
                <Image
                  src={bgImage}
                  alt={ev.name}
                  fill
                  loading="lazy"
                  placeholder="blur"
                  sizes="(max-width: 480px) 100vw, 440px"
                  className="object-cover opacity-35"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-b from-cinema-black/80 via-cinema-black/85 to-cinema-crimson/45"
                />
              </div>

              {/* Ticket top section */}
              <div className="relative z-10 px-5 pt-5 pb-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded bg-cinema-gold px-2.5 py-0.5 font-bebas text-xs tracking-[0.18em] text-cinema-black">
                    {ev.admitLabel}
                  </span>
                  <span className="font-poppins text-xs tracking-widest text-cinema-gold/90">
                    {ev.ticketCode}
                  </span>
                </div>

                <h3 className="mt-3 font-bebas text-3xl tracking-wide text-cinema-cream">
                  {ev.name}
                </h3>
                <p className="font-playfair text-sm italic text-cinema-pink">
                  {ev.subtitle}
                </p>

                <div className="mt-3 space-y-1 font-poppins text-sm text-cinema-cream/90">
                  <p>
                    <span className="font-semibold text-cinema-gold">Date:</span>{" "}
                    {ev.dateLabel}
                  </p>
                  <p>
                    <span className="font-semibold text-cinema-gold">Time:</span>{" "}
                    {ev.timeLabel}
                  </p>
                  <p>
                    <span className="font-semibold text-cinema-gold">Venue:</span>{" "}
                    {ev.venue}
                  </p>
                </div>

                <p className="mt-3 font-poppins text-sm leading-relaxed text-cinema-cream/80">
                  {ev.description}
                </p>
              </div>

              {/* Dashed tear line with semicircle notches */}
              <div className="relative z-10 flex items-center">
                <span
                  aria-hidden="true"
                  className="-ml-3 h-6 w-6 shrink-0 rounded-full border-r-2 border-cinema-gold/65 bg-cinema-black"
                />
                <div className="mx-1 w-full border-t-2 border-dashed border-cinema-gold/45" />
                <span
                  aria-hidden="true"
                  className="-mr-3 h-6 w-6 shrink-0 rounded-full border-l-2 border-cinema-gold/65 bg-cinema-black"
                />
              </div>

              {/* Ticket stub action buttons */}
              <div className="relative z-10 grid grid-cols-2 gap-3 px-5 py-4">
                <button
                  type="button"
                  onClick={() =>
                    downloadEventIcs(ev, SITE_CONFIG.couple.displayNames)
                  }
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-cinema-gold/70 bg-cinema-black/75 px-3 py-2.5 font-poppins text-xs font-semibold uppercase tracking-wider text-cinema-gold transition-colors active:bg-cinema-gold active:text-cinema-black"
                >
                  <CalendarPlus className="h-4 w-4 shrink-0" />
                  <span>{SITE_CONFIG.eventsSection.calendarBtnLabel}</span>
                </button>

                <a
                  href={ev.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cinema-crimson to-cinema-pink px-3 py-2.5 font-poppins text-xs font-semibold uppercase tracking-wider text-cinema-cream shadow-[0_4px_16px_rgba(230,57,124,0.35)] transition-transform active:scale-95"
                >
                  <MapPin className="h-4 w-4 shrink-0" />
                  <span>{SITE_CONFIG.eventsSection.directionsBtnLabel}</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
