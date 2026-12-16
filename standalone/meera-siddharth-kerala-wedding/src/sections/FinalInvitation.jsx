import { Heart } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { Reveal } from "../components/Reveal";

export function FinalInvitation({ onOpenRsvp }) {
  return (
    <footer className="relative flex min-h-[92dvh] items-center justify-center overflow-hidden bg-kerala-sand py-24 text-kerala-ivory">
      {/* Sunset over Kerala Backwaters */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={weddingConfig.assets.houseboatSunset}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-kerala-ink/85 via-kerala-ink/45 to-kerala-ink/60" />
      </div>

      <Reveal className="relative z-10 mx-auto max-w-2xl px-6 text-center">
        <img
          src={weddingConfig.assets.jasmineDetails}
          alt="Floating jasmine detail"
          loading="lazy"
          className="mx-auto mb-6 h-16 w-16 rounded-full border-2 border-kerala-champagne/70 object-cover shadow-lg"
        />

        <p className="font-serif text-xl italic leading-relaxed text-kerala-ivory/95 sm:text-2xl">
          {weddingConfig.closing.line1}
        </p>
        <p className="mt-2 font-sans text-sm text-kerala-ivory/85 sm:text-base">
          {weddingConfig.closing.line2}
        </p>

        <h2
          className="mt-7 font-script text-kerala-champagne drop-shadow-md"
          style={{ fontSize: "clamp(2.8rem, 7vw, 4.8rem)" }}
        >
          {weddingConfig.couple.displayNames}
        </h2>

        <p className="mt-2 font-sans text-xs uppercase tracking-[0.28em] text-kerala-ivory/85">
          {weddingConfig.weddingDateDisplay} · {weddingConfig.locationShort}
        </p>

        <button
          type="button"
          onClick={onOpenRsvp}
          className="mt-8 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-kerala-champagne bg-kerala-ivory/95 px-8 py-3 font-sans text-xs font-semibold uppercase tracking-[0.22em] text-kerala-backwater shadow-lg transition-colors hover:bg-kerala-champagne hover:text-kerala-ink"
        >
          <Heart className="h-4 w-4" />
          <span>{weddingConfig.rsvp.buttonLabel}</span>
        </button>

        <div className="mx-auto mt-12 h-px w-24 bg-kerala-champagne/45" />
        <p className="mt-5 font-serif text-base italic text-kerala-ivory/90">
          {weddingConfig.families.footerLine}
        </p>
        <p className="mt-1 font-sans text-xs tracking-widest text-kerala-champagne/80">
          {weddingConfig.social.hashtag}
        </p>
      </Reveal>
    </footer>
  );
}
