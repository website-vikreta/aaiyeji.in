import { ArrowUp } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

export function Footer() {
  return (
    <footer className="relative flex min-h-[88dvh] items-center justify-center overflow-hidden bg-royal-wine py-24 text-royal-pearl">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={weddingConfig.assets.palaceEvening}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2a1c1e] via-[#2a1c1e]/55 to-[#2a1c1e]/75" />
      </div>

      <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
        <p className="font-serif text-xl italic text-royal-softgold sm:text-2xl">
          {weddingConfig.closing.line1}
        </p>
        <p className="mt-3 font-sans text-sm leading-relaxed text-royal-pearl/85 sm:text-base">
          {weddingConfig.closing.line2}
        </p>

        <h2
          className="mt-7 font-script text-royal-softgold"
          style={{ fontSize: "clamp(2.8rem, 7vw, 4.8rem)" }}
        >
          {weddingConfig.couple.displayNames}
        </h2>

        <p className="mt-2 font-label text-xs uppercase tracking-[0.28em] text-royal-pearl/85">
          {weddingConfig.weddingDateDisplay} · {weddingConfig.cityState}
        </p>

        <div className="mx-auto my-8 h-px w-24 bg-royal-softgold/45" />

        <p className="font-serif text-base italic text-royal-pearl/90">
          {weddingConfig.families.footerLine}
        </p>
        <p className="mt-1 font-label text-xs tracking-widest text-royal-softgold/80">
          {weddingConfig.socialLinks.hashtag}
        </p>

        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="mt-10 inline-flex min-h-[44px] items-center gap-2 border border-royal-softgold/45 px-5 py-2 font-label text-[11px] uppercase tracking-[0.22em] text-royal-softgold transition-colors hover:bg-royal-softgold hover:text-royal-ink"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Back to the beginning</span>
        </button>
      </div>
    </footer>
  );
}
