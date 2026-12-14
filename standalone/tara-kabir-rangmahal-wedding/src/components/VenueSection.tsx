import React from "react";
import { Compass, MapPin } from "lucide-react";
import { UTSAV_DATA } from "@/data/utsavData";

export function VenueSection() {
  return (
    <section
      id="venue"
      className="blush-sandstone-surface relative overflow-hidden py-20 md:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border-2 border-[#EE9B00]/55 bg-white p-2 shadow-2xl">
              <img
                src="/images/udaipur-palace-facade.webp"
                alt="Rangmahal Lake Palace Udaipur watercolour illustration"
                className="aspect-[16/10] w-full rounded-2xl object-cover"
              />
            </div>
            <div className="mt-4 overflow-hidden rounded-2xl border border-[#EE9B00]/45 bg-[#FFFDF8] p-2 shadow-md">
              <img
                src="/images/jharokha-balustrade.webp"
                alt="Carved sandstone jharokha balustrade"
                className="h-24 w-full rounded-xl object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="font-sans-body text-xs font-bold uppercase tracking-[0.28em] text-[#E04826]">
              {UTSAV_DATA.venue.overline}
            </p>
            <h2
              className="font-display mt-2 font-bold text-[#064245]"
              style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.2rem)" }}
            >
              {UTSAV_DATA.venue.title}
            </h2>
            <p className="font-display mt-1 text-xl font-medium italic text-[#C2185B]">
              {UTSAV_DATA.venue.subtitle}
            </p>

            <p className="font-sans-body mt-4 flex items-start gap-2.5 text-sm leading-relaxed text-[#1B2347]/85 sm:text-base">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#E04826]" />
              <span>{UTSAV_DATA.venue.address}</span>
            </p>

            <div className="mt-6 rounded-2xl border-l-4 border-[#EE9B00] bg-white/80 p-4 shadow-sm">
              <p className="font-sans-body flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0B6E6E]">
                <Compass className="h-4 w-4" />
                <span>Boats, Airport &amp; Arrival</span>
              </p>
              <p className="font-sans-body mt-1.5 text-sm leading-relaxed text-[#1B2347]/80">
                {UTSAV_DATA.venue.arrivalNote}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <a
                href={UTSAV_DATA.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-sans-body inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0B6E6E] to-[#064245] px-7 py-3 text-xs font-bold uppercase tracking-[0.2em] text-[#FFF7EC] shadow-lg transition-transform hover:scale-105"
              >
                <MapPin className="h-4 w-4 text-[#EE9B00]" />
                <span>View Location</span>
              </a>

              <img
                src="/images/royal-elephant.webp"
                alt="Royal ceremonial elephant"
                className="h-20 w-auto object-contain mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
