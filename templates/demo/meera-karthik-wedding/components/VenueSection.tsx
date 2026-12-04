import React from "react";
import Image from "next/image";
import { Compass, Plane, Sparkles } from "lucide-react";
import { COUPLE } from "../data/kalyanamData";
import { SilkWaveTransition, TempleGopuramSkyline } from "./Illustrations";

export default function VenueSection() {
  return (
    <section id="venue" className="relative overflow-hidden">
      <SilkWaveTransition
        topColor="#9D174D"
        bottomColor="#114728"
        zariColor="#FDE047"
      />

      <div className="surface-banana-emerald text-[#FFF9EE] pt-16 sm:pt-24 pb-20 sm:pb-28 px-5 sm:px-10 relative">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-xs sm:text-sm uppercase tracking-[0.3em] font-bold text-[#FDE047] mb-3">
              The Wedding Courtyard · विवाह स्थळम्
            </p>
            <h2 className="font-display font-black text-4xl sm:text-6xl md:text-7xl tracking-tight leading-[1.04]">
              {COUPLE.venueName}
            </h2>
            <p className="mt-3 font-editorial italic text-xl sm:text-2xl text-[#FEF3C7]/90">
              {COUPLE.venueAddress}
            </p>
          </div>

          {/* Open Two-Column Architectural Layout — NO CARDS */}
          <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 relative">
              <div className="relative h-[360px] sm:h-[460px] w-full temple-arch-frame overflow-hidden shadow-[0_24px_65px_rgba(0,0,0,0.45)] ring-2 ring-[#FBBF24]/50">
                <Image
                  src="/invite/meera-karthik-wedding/images/venue-courtyard.jpg"
                  alt="Dakshin Heritage Courtyard with teak pillars and kolam"
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="font-editorial text-2xl sm:text-3xl leading-snug text-[#FEF3C7]">
                  Carved Chettinad teakwood pillars, hand-laid Athangudi tiles dusted in white kolam, and temple bells echoing from Kapaleeshwarar Street.
                </p>
              </div>

              <div className="space-y-6 pt-4 border-t border-[#FBBF24]/30">
                <div className="flex items-start gap-4">
                  <Plane className="w-5 h-5 text-[#FDE047] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#FDE047]">
                      Arrivals &amp; Transfers
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-[#FFF9EE]/85 leading-relaxed">
                      35 minutes from Chennai International Airport (MAA). Complimentary family shuttles depart from Taj Connemara &amp; ITC Grand Chola every 45 minutes.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Sparkles className="w-5 h-5 text-[#FDE047] shrink-0 mt-1" />
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#FDE047]">
                      Temple Courtyard Hospitality
                    </h3>
                    <p className="mt-1 text-sm sm:text-base text-[#FFF9EE]/85 leading-relaxed">
                      Valet parking, shaded elders&rsquo; seating near the mandapam, and endless hot degree filter kaapi from sunrise onward.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={COUPLE.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#FACC15] px-7 py-3.5 text-xs sm:text-sm uppercase tracking-[0.2em] font-bold text-[#2C100B] hover:bg-[#FEF08A] transition-colors shadow-lg"
                >
                  <Compass className="w-4 h-4" />
                  Open Mylapore Directions
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Architectural Temple Gopuram Skyline at Base */}
        <div className="mt-16 text-[#FDE047]">
          <TempleGopuramSkyline className="h-24 sm:h-32" />
        </div>
      </div>
    </section>
  );
}
