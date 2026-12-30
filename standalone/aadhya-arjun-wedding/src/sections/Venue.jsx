import { ExternalLink, MapPin } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

export default function Venue() {
  return (
    <section
      id="venue"
      className="relative flex min-h-[82vh] items-center justify-center overflow-hidden py-24 sm:py-32"
    >
      <img
        src="/to-aadhya-arjun-wedding/images/backgrounds/venue.webp"
        alt={weddingConfig.venue.name}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forestPrimary/65 via-forestPrimary/35 to-forestPrimary/75" />

      <img
        src="/to-aadhya-arjun-wedding/images/flowers/white-lilies.webp"
        alt=""
        className="pointer-events-none absolute -bottom-10 -left-10 w-48 opacity-75 sm:w-72"
      />

      <div className="paper-texture relative z-10 mx-6 max-w-xl rounded-t-[150px] rounded-b-2xl border border-gold/60 bg-cream/95 px-8 py-14 text-center text-earthy shadow-[0_30px_80px_rgba(16,41,31,0.35)] backdrop-blur-sm sm:px-14 sm:py-16">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/55 bg-ivory text-forestPrimary">
          <MapPin className="h-5 w-5 text-gold" />
        </div>

        <p className="mt-5 text-xs font-medium uppercase tracking-[0.32em] text-forestSecondary">
          The Wedding Venue
        </p>

        <h2 className="mt-3 font-playfair text-3xl font-normal text-forestPrimary sm:text-5xl">
          {weddingConfig.venue.name}
        </h2>

        <p className="mt-4 font-cormorant text-xl text-earthy">
          {weddingConfig.venue.addressLine1}
          <br />
          {weddingConfig.venue.addressLine2}
        </p>

        <p className="mt-3 text-xs font-medium uppercase tracking-[0.22em] text-gold">
          {weddingConfig.wedding.dateDisplay} &middot; {weddingConfig.wedding.timeDisplay}
        </p>

        <p className="mt-4 text-xs leading-relaxed text-earthy/80 sm:text-sm">
          {weddingConfig.venue.travelInfo}
        </p>

        <a
          href={weddingConfig.venue.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-forestPrimary bg-forestPrimary px-8 py-3.5 text-xs font-medium uppercase tracking-[0.24em] text-cream transition-all duration-300 hover:bg-forestSecondary"
        >
          <span>Get Directions</span>
          <ExternalLink className="h-3.5 w-3.5 text-gold" />
        </a>
      </div>
    </section>
  );
}
