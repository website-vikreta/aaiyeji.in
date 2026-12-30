"use client";

import { ExternalLink, Mail, MapPin, Phone, Calendar } from "lucide-react";
import { premiereData } from "@/data/wedding";
import { CreditReveal } from "./CreditReveal";

export function LocationPremiere() {
  return (
    <section
      id="venue"
      className="relative overflow-hidden border-t border-gold/20 bg-burgundy-dark py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-condensed text-[11px] uppercase tracking-[0.42em] text-gold">
            The Location Premiere
          </p>
          <CreditReveal>
            <h2 className="marquee-gold-text mt-3 font-serif text-4xl font-semibold sm:text-6xl">
              {premiereData.venue.name}
            </h2>
          </CreditReveal>
          <div className="gold-rule mx-auto mt-6 max-w-xs" />
        </div>

        <div className="mt-14 grid grid-cols-1 overflow-hidden border border-gold/35 bg-cinema shadow-[0_32px_90px_-24px_rgba(0,0,0,0.9)] lg:grid-cols-12">
          {/* Cinematic Venue Reveal */}
          <div className="relative min-h-[300px] overflow-hidden lg:col-span-7">
            <img
              src={premiereData.venue.image}
              alt="Grand vintage theatre stage at Rambagh Palace, Jaipur"
              loading="lazy"
              className="h-full w-full object-cover transition duration-1000 hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cinema/90 via-cinema/25 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <span className="font-condensed text-[10px] uppercase tracking-[0.34em] text-gold">
                On Location · {premiereData.dates.city}
              </span>
              <p className="mt-1 font-serif text-2xl italic text-ivory sm:text-3xl">
                {premiereData.venue.name}
              </p>
            </div>
          </div>

          {/* Location Info Panel */}
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-5">
            <div>
              <p className="font-sans text-sm leading-[1.82] text-champagne/85">
                {premiereData.venue.description}
              </p>

              <dl className="mt-7 space-y-4 border-t border-gold/20 pt-6 text-sm text-ivory/90">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" />
                  <span>{premiereData.venue.address}</span>
                </div>
                <div className="flex items-start gap-3">
                  <Calendar className="mt-1 h-4 w-4 shrink-0 text-gold" />
                  <span>{premiereData.venue.dateTime}</span>
                </div>
              </dl>

              <div className="mt-6 h-40 w-full overflow-hidden border border-gold/25 bg-black">
                <iframe
                  title={`Map to ${premiereData.venue.name}`}
                  src={premiereData.venue.embedUrl}
                  className="h-full w-full border-0 brightness-[0.82] contrast-[1.1] grayscale-[50%] invert-[92%] hue-rotate-[330deg]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>

            <div className="mt-7 space-y-4">
              <a
                href={premiereData.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-gold bg-gold px-6 py-3 font-condensed text-xs uppercase tracking-[0.26em] text-cinema transition hover:bg-champagne"
              >
                <span>Google Maps Directions</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <div className="flex flex-wrap items-center justify-between gap-2 font-condensed text-[11px] tracking-[0.14em] text-champagne/75">
                <a
                  href={`tel:${premiereData.venue.conciergePhone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 hover:text-gold"
                >
                  <Phone className="h-3 w-3 text-gold" />
                  <span>{premiereData.venue.conciergePhone}</span>
                </a>
                <a
                  href={`mailto:${premiereData.venue.conciergeEmail}`}
                  className="inline-flex items-center gap-1.5 hover:text-gold"
                >
                  <Mail className="h-3 w-3 text-gold" />
                  <span>{premiereData.venue.conciergeEmail}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
