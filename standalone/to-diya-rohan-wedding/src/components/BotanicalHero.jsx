import { weddingConfig } from "../data/weddingConfig";
import { SideOrnament } from "./SideOrnament";

export function BotanicalHero() {
  return (
    <section
      id="hero"
      className="botanical-paper relative flex min-h-[100dvh] items-center overflow-hidden pb-16 pt-28 text-garden-charcoal"
    >
      <SideOrnament chapter="01" label="THE BEGINNING" />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-6 sm:px-10 lg:grid-cols-12">
        {/* Left/Top Asymmetrical Typography */}
        <div className="lg:col-span-5">
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.3em] text-garden-olive">
            {weddingConfig.hero.overline}
          </p>

          <h1
            className="mt-4 font-headline font-normal leading-[0.96] tracking-tight text-garden-charcoal"
            style={{ fontSize: "clamp(3rem, 7vw, 5.2rem)" }}
          >
            <span className="block">{weddingConfig.couple.bride}</span>
            <span className="my-1 block font-script text-4xl text-garden-olive sm:text-5xl">
              &amp;
            </span>
            <span className="block">{weddingConfig.couple.groom}</span>
          </h1>

          <p className="mt-5 font-script text-2xl text-garden-charcoal/85 sm:text-3xl">
            {weddingConfig.hero.annotation}
          </p>

          <div className="mt-7 inline-flex items-center gap-3 border-t border-garden-dusty/55 pt-4">
            <span className="font-sans text-xs font-medium uppercase tracking-[0.26em] text-garden-charcoal/80">
              {weddingConfig.weddingDateDisplay} · {weddingConfig.locationDisplay}
            </span>
          </div>
        </div>

        {/* Right Layered Arch Composition */}
        <div className="relative mx-auto w-full max-w-[380px] lg:col-span-7 lg:max-w-[440px]">
          {/* Offset decorative arch behind */}
          <div
            aria-hidden="true"
            className="absolute -right-4 -top-4 bottom-4 left-4 rounded-t-[240px] border border-garden-dusty/60 bg-garden-powder/35"
          />

          {/* Main arched couple photograph */}
          <div className="relative z-10 overflow-hidden rounded-t-[240px] rounded-b-xl border border-garden-dusty/40 bg-garden-ivory p-2 shadow-xl">
            <img
              src={weddingConfig.assets.indianCouplePastel}
              alt={`${weddingConfig.couple.displayNames} in pastel wedding attire`}
              className="aspect-[3/4] w-full rounded-t-[230px] rounded-b-lg object-cover object-top"
            />
          </div>

          {/* Extending floral branch on left */}
          <img
            src={weddingConfig.assets.floralCorners}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-8 -left-10 z-20 h-44 w-auto opacity-75 mix-blend-multiply sm:h-52"
          />

          {/* Tiny bird illustration near opposite top-right corner */}
          <img
            src={weddingConfig.assets.lovebirdsIllustration}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-6 z-20 h-24 w-auto rounded-full opacity-90 mix-blend-multiply sm:h-28"
          />
        </div>
      </div>
    </section>
  );
}
