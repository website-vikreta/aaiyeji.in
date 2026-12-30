"use client";

import { ExternalLink, Mail, MapPin, Phone, Plane, Train, Building2 } from "lucide-react";
import { weddingConfig } from "@/data/wedding";
import { GoldDivider } from "./GoldDivider";
import { TextMaskReveal } from "./WatercolorReveal";

const ICONS = [Plane, Train, Building2];

export function VenueSection() {
  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-parchment/50 py-24 sm:py-32"
    >
      <img
        src={weddingConfig.assets.botanical.bayLeaves}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 bottom-16 hidden w-44 rotate-12 opacity-40 lg:block"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.34em] text-sage-deep sm:text-[11px]">
            The Setting
          </p>
          <TextMaskReveal>
            <h2 className="mt-2 font-script text-5xl text-espresso sm:text-6xl md:text-7xl">
              The Palace &amp; Travel
            </h2>
          </TextMaskReveal>
          <p className="mt-3 font-serif text-lg italic leading-relaxed text-espresso-muted sm:text-xl">
            {weddingConfig.venue.name}, {weddingConfig.dates.city}
          </p>
          <GoldDivider variant="arch" className="pt-4" />
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Venue Card + Framed Map */}
          <div className="flex flex-col overflow-hidden rounded-3xl border border-gold/35 bg-ivory shadow-stationery lg:col-span-7">
            <div className="relative h-64 w-full overflow-hidden border-b border-gold/25 bg-linen sm:h-80">
              <iframe
                title={`Map to ${weddingConfig.venue.name}`}
                src={weddingConfig.venue.embedUrl}
                className="h-full w-full border-0 grayscale-[28%] sepia-[18%] contrast-[0.96]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold-deep" />
                  <div>
                    <h3 className="font-display text-lg uppercase tracking-[0.14em] text-espresso">
                      {weddingConfig.venue.name}
                    </h3>
                    <p className="mt-1 font-serif text-base text-espresso-muted">
                      {weddingConfig.venue.address}
                    </p>
                  </div>
                </div>

                <p className="mt-5 font-serif text-[17px] leading-[1.75] text-espresso-muted">
                  {weddingConfig.venue.description}
                </p>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <a
                  href={weddingConfig.venue.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gold bg-espresso px-6 py-2.5 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-ivory transition hover:bg-sage-deep"
                >
                  <span>Open Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={`tel:${weddingConfig.venue.conciergePhone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 font-sans text-xs text-espresso-muted transition hover:text-espresso"
                >
                  <Phone className="h-3.5 w-3.5 text-gold-deep" />
                  <span>{weddingConfig.venue.conciergePhone}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Travel & Concierge Details */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-5">
            {weddingConfig.venue.travel.map((item, idx) => {
              const Icon = ICONS[idx % ICONS.length];
              return (
                <div
                  key={item.label}
                  className="rounded-2xl border border-gold/30 bg-ivory/92 p-6 shadow-card transition duration-300 hover:border-gold/55"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-sage-deep">
                      <Icon className="h-4 w-4 text-gold-deep" />
                      {item.label}
                    </span>
                    <span className="rounded-full bg-parchment px-3 py-1 font-sans text-[10px] text-espresso-soft">
                      {item.duration}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-medium text-espresso">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-serif text-base leading-relaxed text-espresso-muted">
                    {item.detail}
                  </p>
                </div>
              );
            })}

            <div className="rounded-2xl border border-dashed border-gold/45 bg-ivory/75 p-5 text-center">
              <p className="font-sans text-[10px] uppercase tracking-[0.26em] text-gold-deep">
                Guest Concierge Desk
              </p>
              <a
                href={`mailto:${weddingConfig.venue.conciergeEmail}`}
                className="mt-1.5 inline-flex items-center gap-2 font-serif text-lg text-espresso transition hover:text-sage-deep"
              >
                <Mail className="h-4 w-4 text-gold-deep" />
                <span>{weddingConfig.venue.conciergeEmail}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
