"use client";

import Image from "next/image";
import { Navigation } from "lucide-react";
import { SITE_CONFIG } from "@/content/site";

export function CinemaVenue() {
  return (
    <section
      className="relative w-full overflow-hidden bg-cinema-black px-5 py-16"
      aria-label="Wedding Venue"
    >
      <div className="text-center">
        <p className="font-poppins text-xs uppercase tracking-[0.28em] text-cinema-gold">
          {SITE_CONFIG.venue.overline}
        </p>
        <h2
          className="mt-2 font-bebas tracking-wider text-cinema-cream"
          style={{ fontSize: "clamp(2.1rem, 8vw, 2.8rem)" }}
        >
          {SITE_CONFIG.venue.title}
        </h2>
      </div>

      <div className="mt-8 overflow-hidden rounded-2xl border-2 border-cinema-gold/60 bg-[#140B14] shadow-[0_16px_40px_rgba(0,0,0,0.8)]">
        <div className="relative aspect-[16/10] w-full">
          <Image
            src={SITE_CONFIG.images.venue}
            alt={SITE_CONFIG.venue.title}
            fill
            loading="lazy"
            placeholder="blur"
            sizes="(max-width: 480px) 100vw, 440px"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#140B14] via-transparent to-transparent"
          />
        </div>

        <div className="px-5 pb-6 pt-3 text-center">
          <p className="font-poppins text-base font-medium text-cinema-cream">
            {SITE_CONFIG.venue.addressLine1}
          </p>
          <p className="font-poppins text-sm text-cinema-cream/80">
            {SITE_CONFIG.venue.addressLine2}
          </p>
          <p className="mt-2 font-playfair text-sm italic text-cinema-gold">
            {SITE_CONFIG.venue.note}
          </p>

          {/* Lazy-loaded Google Maps embed */}
          <div className="mt-5 overflow-hidden rounded-xl border border-cinema-gold/35 bg-cinema-black">
            <iframe
              title={`${SITE_CONFIG.venue.title} Map`}
              src={SITE_CONFIG.venue.mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-48 w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180"
            />
          </div>

          <a
            href={SITE_CONFIG.venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border-2 border-cinema-gold bg-gradient-to-r from-cinema-crimson via-cinema-pink to-cinema-crimson px-6 py-3 font-bebas text-xl tracking-[0.14em] text-cinema-cream shadow-[0_6px_24px_rgba(230,57,124,0.35)] transition-transform active:scale-95"
          >
            <Navigation className="h-5 w-5" />
            <span>{SITE_CONFIG.venue.directionsLabel}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
