"use client";

import { useRef, useState } from "react";
import { useInView } from "motion/react";
import { ExternalLink, Mail, MapPin, Phone, Calendar } from "lucide-react";
import { railwayData } from "@/data/railway";
import { SplitFlapRow } from "./SplitFlapBoard";

export function DestinationJaipur() {
  const boardRef = useRef<HTMLDivElement>(null);
  const inView = useInView(boardRef, { once: true, amount: 0.35 });
  const [manualReplay, setManualReplay] = useState(0);

  return (
    <section
      id="destination"
      className="aged-paper relative overflow-hidden py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sign text-xs font-semibold uppercase tracking-[0.34em] text-rust">
            Final Stop · Platform 01
          </p>
          <h2 className="mt-2 font-serif text-4xl font-bold text-rail-forest sm:text-5xl">
            Destination: {railwayData.dates.destinationShort}
          </h2>
        </div>

        {/* Animated Vintage Destination Board */}
        <div
          ref={boardRef}
          onClick={() => setManualReplay((k) => k + 1)}
          className="mx-auto mt-10 max-w-4xl cursor-pointer rounded-xl border-4 border-brass bg-rail-forest p-5 shadow-[0_22px_54px_-20px_rgba(20,46,38,0.45)] sm:p-7"
          title="Click to replay board flip"
        >
          <div className="space-y-3" key={manualReplay}>
            <SplitFlapRow label="Terminus" value="JAIPUR JUNCTION" active={inView} startDelayMs={60} highlight />
            <SplitFlapRow label="Palace Venue" value="JAI MAHAL PALACE" active={inView} startDelayMs={300} />
            <SplitFlapRow label="Arrival Date" value="18 FEB 2027" active={inView} startDelayMs={520} />
          </div>
        </div>

        {/* Venue Photo & Directions Grid */}
        <div className="mt-10 grid grid-cols-1 overflow-hidden rounded-2xl border-2 border-brass/60 bg-cream shadow-[0_24px_60px_-24px_rgba(20,46,38,0.24)] lg:grid-cols-12">
          <div className="relative min-h-[260px] overflow-hidden lg:col-span-6">
            <img
              src={railwayData.destination.image}
              alt="Heritage Indian railway station & Jaipur destination"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-rail-forest/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-cream">
              <span className="font-sign text-[10px] uppercase tracking-[0.26em] text-brass-bright">
                {railwayData.destination.stationCode}
              </span>
              <p className="font-serif text-2xl font-bold">{railwayData.destination.venue}</p>
            </div>
          </div>

          <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-6">
            <div>
              <p className="font-sans text-sm leading-[1.8] text-rail-forest/85">
                {railwayData.destination.description}
              </p>

              <dl className="mt-6 space-y-3 border-t border-rail/20 pt-5 text-sm text-rail-forest">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-rust" />
                  <span>{railwayData.destination.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-rust" />
                  <span>
                    {railwayData.dates.range} · Wedding on {railwayData.dates.weddingDate}
                  </span>
                </div>
              </dl>

              <div className="mt-5 h-40 w-full overflow-hidden rounded-lg border border-rail/25 bg-aged/40">
                <iframe
                  title={`Map to ${railwayData.destination.venue}`}
                  src={railwayData.destination.embedUrl}
                  className="h-full w-full border-0 contrast-[0.96] sepia-[18%]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <a
                href={railwayData.destination.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-rail bg-rail px-6 py-2.5 font-sign text-xs font-semibold uppercase tracking-[0.22em] text-cream transition hover:border-rust hover:bg-rust"
              >
                <span>Google Maps Directions</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <div className="flex flex-wrap gap-4 font-sans text-xs text-rail/80">
                <a
                  href={`tel:${railwayData.destination.conciergePhone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 hover:text-rust"
                >
                  <Phone className="h-3.5 w-3.5 text-rust" />
                  <span>{railwayData.destination.conciergePhone}</span>
                </a>
                <a
                  href={`mailto:${railwayData.destination.conciergeEmail}`}
                  className="inline-flex items-center gap-1.5 hover:text-rust"
                >
                  <Mail className="h-3.5 w-3.5 text-rust" />
                  <span>Desk</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
