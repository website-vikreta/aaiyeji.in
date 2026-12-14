import { Compass, MapPin } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { SectionTransition } from "../components/SectionTransition";

export function Venue() {
  return (
    <section
      id="venue"
      className="relative overflow-hidden bg-ivory py-24 text-obsidian md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <SectionTransition className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <img
              src={weddingConfig.assets.heritageVenue}
              alt={`${weddingConfig.venue.name} heritage architecture`}
              loading="lazy"
              className="aspect-[16/11] w-full object-cover shadow-2xl"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson">
              {weddingConfig.venue.overline}
            </p>
            <h2
              className="mt-3 font-display font-normal leading-tight text-obsidian"
              style={{ fontSize: "clamp(2.4rem, 5vw, 3.8rem)" }}
            >
              {weddingConfig.venue.name}
            </h2>

            <p className="mt-4 flex items-start gap-2.5 font-sans text-sm leading-relaxed text-muted-brown sm:text-base">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-crimson" />
              <span>{weddingConfig.venue.address}</span>
            </p>

            <p className="mt-3 font-serif text-lg italic text-burgundy">
              {weddingConfig.venue.dateTimeSummary}
            </p>

            <div className="mt-6 border-t border-muted-brown/20 pt-5">
              <p className="flex items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-crimson">
                <Compass className="h-4 w-4" />
                <span>Travel Information</span>
              </p>
              <p className="mt-2 font-sans text-sm leading-relaxed text-muted-brown">
                {weddingConfig.venue.travelInfo}
              </p>
            </div>

            <a
              href={weddingConfig.venue.mapsUrl || "https://maps.google.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[46px] items-center justify-center gap-2.5 bg-obsidian px-8 py-3 font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-ivory transition-colors hover:bg-burgundy"
            >
              <MapPin className="h-4 w-4 text-gold" />
              <span>View Location</span>
            </a>
          </div>
        </SectionTransition>

        {/* Atmospheric candlelit corridor transition */}
        <SectionTransition delay={0.12} className="mt-16 overflow-hidden">
          <img
            src={weddingConfig.assets.candlelitCorridor}
            alt="Candlelit corridor leading to the wedding celebration"
            loading="lazy"
            className="aspect-[21/7] w-full object-cover"
          />
        </SectionTransition>
      </div>
    </section>
  );
}
