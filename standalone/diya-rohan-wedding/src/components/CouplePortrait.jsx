import { weddingConfig } from "../data/weddingConfig";

export function CouplePortrait() {
  return (
    <section className="relative overflow-hidden bg-garden-blush/25 py-24 text-garden-charcoal md:py-32">
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 sm:px-10 md:grid-cols-12">
        <div className="relative mx-auto w-full max-w-[340px] md:col-span-6">
          {/* Thin offset arch outline */}
          <div
            aria-hidden="true"
            className="absolute -left-4 -top-4 bottom-4 right-4 rounded-t-[200px] border border-garden-olive/45"
          />

          <div className="relative z-10 overflow-hidden rounded-t-[200px] rounded-b-xl bg-garden-ivory p-2 shadow-lg">
            <img
              src={weddingConfig.assets.indianCouplePastel}
              alt={`${weddingConfig.couple.displayNames} garden frame`}
              loading="lazy"
              className="aspect-[3/4] w-full rounded-t-[190px] rounded-b-lg object-cover object-top"
            />
          </div>

          <img
            src={weddingConfig.assets.romanticArch}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute -inset-4 z-20 h-[calc(100%+2rem)] w-[calc(100%+2rem)] object-contain opacity-85 mix-blend-multiply"
          />
        </div>

        <div className="text-center md:col-span-6 md:text-left">
          <img
            src={weddingConfig.assets.floralCorners}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="mx-auto mb-4 h-16 w-auto opacity-65 mix-blend-multiply md:mx-0"
          />
          <p className="font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-garden-olive">
            The Garden Frame
          </p>
          <p className="mt-3 font-script text-3xl leading-snug text-garden-charcoal sm:text-4xl">
            {weddingConfig.couplePortrait.caption}
          </p>
        </div>
      </div>
    </section>
  );
}
