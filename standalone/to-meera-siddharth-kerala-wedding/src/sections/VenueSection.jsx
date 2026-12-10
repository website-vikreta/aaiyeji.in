import { MapPin, Navigation } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { Reveal } from "../components/Reveal";

export function VenueSection() {
  return (
    <section
      id="venue"
      className="kasavu-paper relative overflow-hidden py-24 text-kerala-ink md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <img
                src={weddingConfig.venue.image}
                alt={weddingConfig.venue.name}
                loading="lazy"
                className="aspect-[16/11] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-kerala-backwater">
              {weddingConfig.venue.overline}
            </p>
            <h2
              className="mt-2 font-serif font-normal leading-tight text-kerala-ink"
              style={{ fontSize: "clamp(2.2rem, 4.5vw, 3.2rem)" }}
            >
              {weddingConfig.venue.name}
            </h2>

            <p className="mt-4 flex items-start gap-2.5 font-sans text-sm leading-relaxed text-kerala-ink/80 sm:text-base">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-kerala-backwater" />
              <span>{weddingConfig.venue.address}</span>
            </p>

            <p className="mt-3 font-serif text-lg italic text-kerala-backwater">
              {weddingConfig.venue.dateLine}
            </p>

            <p className="mt-5 border-t border-kerala-champagne pt-5 font-sans text-sm leading-relaxed text-kerala-ink/75">
              {weddingConfig.venue.note}
            </p>

            <a
              href={weddingConfig.venue.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-kerala-backwater px-7 py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-kerala-ivory shadow-md transition-colors hover:bg-kerala-ink"
            >
              <Navigation className="h-4 w-4" />
              <span>Get Directions</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
