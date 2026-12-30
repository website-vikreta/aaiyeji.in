"use client";

import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { journalData } from "@/data/wedding";
import { EditorialReveal } from "./EditorialReveal";

export function VenueEditorial() {
  return (
    <section
      id="details"
      className="relative overflow-hidden border-b-2 border-ink/15 bg-cream py-24 sm:py-32"
    >
      <img
        src={journalData.assets.cutouts.chhatri}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="cutout-shadow pointer-events-none absolute -right-10 top-14 hidden w-44 opacity-25 lg:block xl:right-8 xl:w-52"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Editorial Guide */}
          <div className="lg:col-span-6">
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.28em] text-forest">
              Field Guide · Where to Go
            </p>
            <EditorialReveal>
              <h2 className="mt-2 font-serif text-5xl font-semibold leading-[0.96] text-ink sm:text-6xl">
                {journalData.details.venueName}
              </h2>
            </EditorialReveal>
            <p className="mt-2 font-script text-2xl text-terracotta sm:text-3xl">
              Delwara, in the Aravalli hills
            </p>
            <p className="mt-5 max-w-lg font-sans text-sm leading-[1.82] text-ink-muted sm:text-[15px]">
              {journalData.details.description}
            </p>

            {/* Striped editorial travel notes — no boxy SaaS cards */}
            <div className="mt-9 divide-y-2 divide-ink/15 border-y-2 border-ink/15">
              {journalData.details.notes.map((n) => (
                <div key={n.label} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4">
                  <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-cobalt sm:col-span-3 sm:pt-1">
                    {n.label}
                  </span>
                  <div className="sm:col-span-9">
                    <h3 className="font-serif text-xl font-semibold text-ink">{n.title}</h3>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-ink-muted sm:text-sm">
                      {n.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href={journalData.details.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-terracotta px-6 py-3 font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-cream shadow-[4px_4px_0px_#231E1A] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-cobalt"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>Google Maps</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <div className="flex flex-wrap items-center gap-4 font-sans text-xs text-ink-muted">
                <a
                  href={`tel:${journalData.details.conciergePhone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-1.5 hover:text-cobalt"
                >
                  <Phone className="h-3.5 w-3.5 text-terracotta" />
                  <span>{journalData.details.conciergePhone}</span>
                </a>
                <a
                  href={`mailto:${journalData.details.conciergeEmail}`}
                  className="inline-flex items-center gap-1.5 hover:text-cobalt"
                >
                  <Mail className="h-3.5 w-3.5 text-terracotta" />
                  <span>{journalData.details.conciergeEmail}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Framed Map Plate */}
          <div className="lg:col-span-6 lg:pt-10">
            <div className="border-2 border-ink bg-cream p-3 shadow-[12px_12px_0px_#455A43] sm:p-4">
              <div className="h-72 w-full overflow-hidden border border-ink/20 bg-cream sm:h-96">
                <iframe
                  title={`Map to ${journalData.details.venueName}`}
                  src={journalData.details.embedUrl}
                  className="h-full w-full border-0 contrast-[0.96] sepia-[14%]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                <span className="font-script text-xl text-forest">
                  map plate · {journalData.dates.city}
                </span>
                <span className="font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-ink-soft">
                  {journalData.details.address}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
