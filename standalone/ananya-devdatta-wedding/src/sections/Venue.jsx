import { MapPin, Compass } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { SectionWrapper } from "../components/SectionWrapper";
import { OrnamentalDivider } from "../components/OrnamentalDivider";

export function Venue() {
  return (
    <SectionWrapper id="venue" parchment>
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Large Heritage Architecture Illustration */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-peshwa-gold/45 shadow-2xl">
            <img
              src={weddingConfig.venue.image}
              alt={`${weddingConfig.venue.name} architectural illustration`}
              loading="lazy"
              className="aspect-[16/11] w-full object-cover"
            />
          </div>
        </div>

        {/* Venue Details */}
        <div className="lg:col-span-5">
          <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-peshwa-emerald">
            {weddingConfig.venue.overline}
          </p>
          <h2
            className="mt-3 font-serif font-semibold text-peshwa-forest"
            style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.2rem)" }}
          >
            {weddingConfig.venue.title}
          </h2>

          <div className="my-5 h-px w-20 bg-peshwa-gold" />

          <h3 className="font-serif text-2xl font-medium text-peshwa-plum">
            {weddingConfig.venue.name}
          </h3>
          <p className="mt-2 flex items-start gap-2.5 font-sans text-sm leading-relaxed text-peshwa-forest/85 sm:text-base">
            <MapPin className="mt-1 h-4 w-4 shrink-0 text-peshwa-emerald" />
            <span>{weddingConfig.venue.address}</span>
          </p>

          <div className="mt-6 border-l-2 border-peshwa-gold/60 pl-4">
            <p className="flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-peshwa-emerald">
              <Compass className="h-4 w-4" />
              <span>Travel &amp; Arrival</span>
            </p>
            <p className="mt-1.5 font-sans text-sm leading-relaxed text-peshwa-forest/80">
              {weddingConfig.venue.travelInstructions}
            </p>
          </div>

          <a
            href={weddingConfig.venue.mapsUrl || "https://maps.google.com"}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-peshwa-forest px-7 py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-peshwa-parchment shadow-lg transition-colors hover:bg-peshwa-plum"
          >
            <MapPin className="h-4 w-4 text-peshwa-gold" />
            <span>View Location</span>
          </a>
        </div>
      </div>

      <OrnamentalDivider />
    </SectionWrapper>
  );
}
