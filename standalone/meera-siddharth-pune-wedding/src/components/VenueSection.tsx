import React from "react";
import { Compass, MapPin } from "lucide-react";
import { WEDDING_DATA } from "@/data/weddingData";
import {
  HeritageWadaArtwork,
  OrnamentalDivider,
} from "@/components/RomanticArtworks";

export function VenueSection() {
  return (
    <section
      id="venue"
      className="parchment-surface relative overflow-hidden py-20 md:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#C5A36A]/45 shadow-2xl">
              <HeritageWadaArtwork className="aspect-[16/11] w-full object-cover" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="font-sans-editorial text-xs font-semibold uppercase tracking-[0.28em] text-[#3C5147]">
              {WEDDING_DATA.venue.overline}
            </p>
            <h2
              className="font-serif-display mt-3 font-semibold text-[#102D25]"
              style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.2rem)" }}
            >
              {WEDDING_DATA.venue.title}
            </h2>

            <div className="my-5 h-px w-20 bg-[#C5A36A]" />

            <h3 className="font-serif-display text-2xl font-medium text-[#24162D]">
              {WEDDING_DATA.venue.name}
            </h3>

            <p className="font-sans-editorial mt-2 flex items-start gap-2.5 text-sm leading-relaxed text-[#102D25]/85 sm:text-base">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#3C5147]" />
              <span>{WEDDING_DATA.venue.address}</span>
            </p>

            <div className="mt-6 border-l-2 border-[#C5A36A]/65 pl-4">
              <p className="font-sans-editorial flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#3C5147]">
                <Compass className="h-4 w-4" />
                <span>Travel &amp; Arrival</span>
              </p>
              <p className="font-sans-editorial mt-1.5 text-sm leading-relaxed text-[#102D25]/80">
                {WEDDING_DATA.venue.travelInstructions}
              </p>
            </div>

            <a
              href={WEDDING_DATA.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans-editorial mt-8 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#102D25] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F1E8D9] shadow-lg transition-colors hover:bg-[#24162D]"
            >
              <MapPin className="h-4 w-4 text-[#C5A36A]" />
              <span>View Location</span>
            </a>
          </div>
        </div>

        <div className="mt-12">
          <OrnamentalDivider />
        </div>
      </div>
    </section>
  );
}
