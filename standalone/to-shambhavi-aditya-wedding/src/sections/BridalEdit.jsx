import { weddingConfig } from "../data/weddingConfig";
import { SectionTransition } from "../components/SectionTransition";

export function BridalEdit() {
  const [title1, title2, title3] = weddingConfig.bridalEdit.titles;
  const [cap1, cap2, cap3, cap4] = weddingConfig.bridalEdit.captions;

  return (
    <section
      id="bridal-edit"
      className="relative overflow-hidden bg-obsidian py-24 text-ivory md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        {/* Spread 1: THE ART OF BEING A BRIDE */}
        <SectionTransition>
          <p className="font-sans text-[11px] uppercase tracking-[0.34em] text-gold">
            {weddingConfig.bridalEdit.overline}
          </p>
          <h2
            className="mt-3 font-display font-normal leading-[0.98] text-ivory"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}
          >
            {title1}
          </h2>
        </SectionTransition>

        <div className="mt-12 grid items-end gap-8 lg:grid-cols-12">
          <SectionTransition className="lg:col-span-7">
            <figure className="overflow-hidden">
              <img
                src={weddingConfig.assets.bridalVeil}
                alt="Dramatic bridal veil editorial photograph"
                loading="lazy"
                className="aspect-[16/11] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <figcaption className="mt-3 font-serif text-base italic text-champagne/80">
                {cap2}
              </figcaption>
            </figure>
          </SectionTransition>

          <SectionTransition delay={0.12} className="lg:col-span-5">
            <figure className="overflow-hidden">
              <img
                src={weddingConfig.assets.bridalJewellery}
                alt="Antique gold bridal jewellery close-up"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <figcaption className="mt-3 font-serif text-base italic text-champagne/80">
                {cap1}
              </figcaption>
            </figure>
          </SectionTransition>
        </div>

        {/* Spread 2: A THOUSAND LITTLE DETAILS & DRESSED IN FOREVER */}
        <div className="mt-24 grid items-center gap-10 lg:grid-cols-12">
          <SectionTransition className="lg:col-span-5 lg:order-2">
            <h3
              className="font-display font-normal leading-[1.02] text-champagne"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3.6rem)" }}
            >
              {title2}
            </h3>
            <p className="mt-4 font-sans text-sm leading-relaxed text-ivory/75 sm:text-base">
              {cap3}
            </p>
            <div className="mt-8 border-t border-gold/25 pt-6">
              <p className="font-display text-2xl tracking-wide text-gold sm:text-3xl">
                {title3}
              </p>
              <p className="mt-2 font-serif text-lg italic text-champagne/80">
                {cap4}
              </p>
            </div>
          </SectionTransition>

          <SectionTransition delay={0.1} className="grid grid-cols-2 gap-5 lg:col-span-7 lg:order-1">
            <img
              src={weddingConfig.assets.bridalHands}
              alt="Bridal hands with mehendi and gold bangles"
              loading="lazy"
              className="aspect-[3/4] w-full object-cover"
            />
            <img
              src={weddingConfig.assets.crimsonRoses}
              alt="Deep burgundy crimson roses editorial still life"
              loading="lazy"
              className="mt-8 aspect-[3/4] w-full object-cover"
            />
          </SectionTransition>
        </div>
      </div>
    </section>
  );
}
