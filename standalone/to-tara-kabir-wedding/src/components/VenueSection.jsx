import { MapPin, Navigation } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

export function VenueSection() {
  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-royal-pearl py-24 text-royal-ink md:py-32"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 sm:px-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-7">
          <div className="border border-royal-gold/40 bg-royal-ivory p-3 shadow-lg">
            <img
              src={weddingConfig.venue.image}
              alt={weddingConfig.venue.name}
              loading="lazy"
              className="aspect-[16/11] w-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-5">
          <p className="font-label text-[11px] uppercase tracking-[0.3em] text-royal-gold">
            {weddingConfig.venue.overline}
          </p>
          <h2
            className="mt-2 font-serif font-medium leading-tight text-royal-ink"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)" }}
          >
            {weddingConfig.venue.name}
          </h2>

          <p className="mt-4 flex items-start gap-2.5 font-sans text-sm leading-relaxed text-royal-ink/80 sm:text-base">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-royal-wine" />
            <span>{weddingConfig.venue.address}</span>
          </p>

          <p className="mt-2 font-label text-xs uppercase tracking-[0.22em] text-royal-wine">
            {weddingConfig.venue.dateLine}
          </p>

          <a
            href={weddingConfig.venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[46px] items-center gap-2.5 border border-royal-ink bg-royal-ink px-7 py-3 font-label text-[11px] font-semibold uppercase tracking-[0.22em] text-royal-pearl transition-colors hover:bg-royal-wine"
          >
            <Navigation className="h-4 w-4 text-royal-softgold" />
            <span>Get Directions</span>
          </a>
        </div>
      </div>
    </section>
  );
}
