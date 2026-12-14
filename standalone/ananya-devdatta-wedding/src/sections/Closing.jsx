import { weddingConfig } from "../data/weddingConfig";

export function Closing() {
  return (
    <footer className="relative overflow-hidden bg-peshwa-plum pt-20 pb-16 text-peshwa-parchment">
      {/* Palace Garden Backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={weddingConfig.assets.palaceGarden}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b1f19] via-peshwa-plum/75 to-peshwa-forest" />
      </div>

      {/* Mogra vines framing top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 flex justify-between opacity-65"
      >
        <img
          src={weddingConfig.assets.mograVines}
          alt=""
          loading="lazy"
          className="w-36 object-contain sm:w-56"
        />
        <img
          src={weddingConfig.assets.mograVines}
          alt=""
          loading="lazy"
          className="w-36 -scale-x-100 object-contain sm:w-56"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
        <img
          src={weddingConfig.assets.peacockOrnament}
          alt="Peacock ornamental flourish"
          loading="lazy"
          className="mx-auto mb-6 h-24 w-auto object-contain opacity-95 sm:h-28"
        />

        <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-peshwa-gold">
          {weddingConfig.closing.overline}
        </p>

        <h2
          className="mt-3 font-serif font-medium text-peshwa-parchment"
          style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
        >
          {weddingConfig.closing.thankYouTitle}
        </h2>

        <p className="mx-auto mt-4 max-w-xl font-sans text-sm leading-relaxed text-peshwa-parchment/85 sm:text-base">
          {weddingConfig.closing.thankYouBody}
        </p>

        <div className="mx-auto my-8 max-w-[220px]">
          <img
            src={weddingConfig.assets.weddingCoupleHero}
            alt={weddingConfig.couple.displayNames}
            loading="lazy"
            className="h-auto w-full object-contain drop-shadow-2xl"
          />
        </div>

        <p className="font-serif text-2xl italic text-peshwa-gold sm:text-3xl">
          {weddingConfig.closing.finalInviteLine}
        </p>
        <p className="mt-3 font-serif text-3xl font-medium tracking-wide text-peshwa-parchment sm:text-4xl">
          {weddingConfig.couple.displayNames}
        </p>
        <p className="mt-1 font-sans text-xs uppercase tracking-[0.24em] text-peshwa-gold/90">
          {weddingConfig.weddingDateDisplay} · {weddingConfig.city}
        </p>

        <div className="mx-auto mt-10 h-px w-28 bg-peshwa-gold/40" />
        <p className="mt-5 font-sans text-xs tracking-wider text-peshwa-parchment/70">
          {weddingConfig.closing.signature}
        </p>
      </div>
    </footer>
  );
}
