"use client";

import { ExternalLink, Mail, MapPin, Phone, Plane, Anchor, Crown } from "lucide-react";
import { weddingData } from "@/data/wedding";
import { CinemaTitleReveal } from "./CinemaTitleReveal";

const TRAVEL_ICONS = [Plane, Anchor, Crown];

export function CinemaVenue() {
  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-navy py-28 sm:py-36"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.42em] text-champagne">
            The Final Destination
          </p>
          <CinemaTitleReveal>
            <h2 className="cinema-title-gold mt-3 font-display text-4xl tracking-[0.14em] uppercase sm:text-6xl">
              {weddingData.venue.name.split("&")[0].trim()}
            </h2>
          </CinemaTitleReveal>
          <p className="mt-3 font-serif text-lg italic text-ivory-muted sm:text-xl">
            {weddingData.venue.address}
          </p>
        </div>

        {/* Photographic showcase + Framed nocturnal map */}
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="overflow-hidden border border-champagne/25 bg-navy-deep lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={weddingData.venue.image}
                alt="Taj Lake Palace courtyard fountain glowing at night"
                loading="lazy"
                className="h-full w-full object-cover transition duration-1000 hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex items-end justify-between gap-4">
                <div>
                  <span className="font-sans text-[9px] uppercase tracking-[0.34em] text-champagne">
                    Udaipur · Lake Pichola
                  </span>
                  <p className="mt-1 font-display text-lg tracking-[0.1em] text-ivory uppercase sm:text-xl">
                    {weddingData.venue.name}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-7 sm:p-9">
              <p className="font-serif text-lg leading-[1.8] text-ivory/90">
                {weddingData.venue.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-6">
                <a
                  href={weddingData.venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-champagne/60 bg-champagne px-6 py-2.5 font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-navy-deep transition hover:bg-champagne-bright"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Open Directions</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={`tel:${weddingData.venue.conciergePhone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 font-sans text-xs text-ivory-muted transition hover:text-champagne"
                >
                  <Phone className="h-3.5 w-3.5 text-champagne" />
                  <span>{weddingData.venue.conciergePhone}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Dark-tinted Map + Concierge */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="h-64 w-full overflow-hidden border border-champagne/25 bg-navy-deep lg:h-72">
              <iframe
                title={`Map to ${weddingData.venue.name}`}
                src={weddingData.venue.embedUrl}
                className="h-full w-full border-0 brightness-[0.82] contrast-[1.08] grayscale-[55%] invert-[92%] hue-rotate-[185deg]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="flex-1 space-y-5 border border-champagne/25 bg-[#0C1628]/90 p-7">
              {weddingData.venue.travel.map((t, idx) => {
                const Icon = TRAVEL_ICONS[idx % TRAVEL_ICONS.length];
                return (
                  <div key={t.tag} className={idx > 0 ? "border-t border-champagne/15 pt-5" : ""}>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-sans text-[10px] uppercase tracking-[0.28em] text-champagne">
                        <Icon className="h-3.5 w-3.5" />
                        {t.tag}
                      </span>
                      <span className="font-sans text-[10px] text-ivory-dim">{t.time}</span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-lg text-ivory">{t.title}</h3>
                    <p className="mt-1 font-serif text-sm leading-relaxed text-ivory-muted">
                      {t.detail}
                    </p>
                  </div>
                );
              })}

              <div className="border-t border-champagne/20 pt-5">
                <a
                  href={`mailto:${weddingData.venue.conciergeEmail}`}
                  className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.06em] text-champagne transition hover:text-champagne-bright"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{weddingData.venue.conciergeEmail}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
