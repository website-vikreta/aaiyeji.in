import { weddingConfig } from "../data/weddingConfig";
import { SectionTransition } from "../components/SectionTransition";

export function ClosingScene() {
  return (
    <footer className="relative flex min-h-[92dvh] items-center justify-center overflow-hidden bg-obsidian py-24 text-ivory">
      {/* Full-bleed atmospheric backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={weddingConfig.assets.coupleCinematic}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/65 to-obsidian/85" />
      </div>

      {/* Subtle crimson roses accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-48 opacity-35 sm:w-72"
      >
        <img
          src={weddingConfig.assets.crimsonRoses}
          alt=""
          loading="lazy"
          className="h-auto w-full object-cover"
        />
      </div>

      <SectionTransition className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <p className="font-sans text-[11px] uppercase tracking-[0.36em] text-gold">
          {weddingConfig.closing.headline}
        </p>

        <h2
          className="mt-6 font-display font-normal leading-[1.02] text-ivory"
          style={{ fontSize: "clamp(2.4rem, 6vw, 4.6rem)" }}
        >
          {weddingConfig.couple.displayNames}
        </h2>

        <p className="mt-4 font-sans text-xs uppercase tracking-[0.28em] text-champagne/85">
          {weddingConfig.weddingDateDisplay}
        </p>

        <div className="mx-auto my-8 h-px w-20 bg-gold/50" />

        <p className="mx-auto max-w-xl font-serif text-xl italic leading-relaxed text-champagne/90 sm:text-2xl">
          {weddingConfig.closing.thankYou}
        </p>
      </SectionTransition>
    </footer>
  );
}
