import { weddingConfig } from "../data/weddingConfig";
import { Reveal } from "../components/Reveal";

export function StarryStory() {
  return (
    <section
      id="story"
      className="kasavu-paper relative overflow-hidden py-24 text-kerala-ink md:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <Reveal className="max-w-3xl">
          <p className="font-sans text-xs font-medium uppercase tracking-[0.28em] text-kerala-backwater">
            Our Story
          </p>
          <h2
            className="mt-3 font-serif font-normal leading-[1.12] text-kerala-ink"
            style={{ fontSize: "clamp(2rem, 4.5vw, 3.3rem)" }}
          >
            {weddingConfig.story.heading}
          </h2>
          <p className="mt-4 font-script text-3xl text-kerala-backwater sm:text-4xl">
            {weddingConfig.story.handwrittenIntro}
          </p>
        </Reveal>

        {/* Large Couple Photograph + Scrapbook Memories */}
        <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl shadow-xl">
              <img
                src={weddingConfig.assets.coupleBackwaters}
                alt="Couple by the Kerala backwaters at golden hour"
                loading="lazy"
                className="aspect-[16/11] w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <p className="font-sans text-sm leading-relaxed text-kerala-ink/80 sm:text-base">
                {weddingConfig.story.howWeMet}
              </p>
              <p className="font-sans text-sm leading-relaxed text-kerala-ink/80 sm:text-base">
                {weddingConfig.story.journey}
              </p>
            </div>
          </Reveal>

          {/* Scrapbook-style overlapping portraits */}
          <Reveal delay={0.12} className="relative lg:col-span-5">
            <div className="relative mx-auto max-w-sm">
              <figure className="w-[78%] -rotate-2 bg-white p-2.5 shadow-lg">
                <img
                  src={weddingConfig.assets.keralaBride}
                  alt="Kerala bride portrait in kasavu saree"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <figcaption className="pt-2 text-center font-script text-2xl text-kerala-backwater">
                  {weddingConfig.couple.bride}
                </figcaption>
              </figure>

              <figure className="-mt-16 ml-auto w-[74%] rotate-2 bg-white p-2.5 shadow-xl">
                <img
                  src={weddingConfig.assets.keralaGroom}
                  alt="Kerala groom portrait in mundu and silk shirt"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
                <figcaption className="pt-2 text-center font-script text-2xl text-kerala-backwater">
                  {weddingConfig.couple.groom}
                </figcaption>
              </figure>

              <img
                src={weddingConfig.assets.jasmineDetails}
                alt="Jasmine flower detail"
                loading="lazy"
                className="pointer-events-none absolute -right-4 -top-6 h-20 w-20 rounded-full border-2 border-white object-cover shadow-md"
              />
            </div>

            <p className="mt-8 border-l-2 border-kerala-champagne pl-4 font-serif text-lg italic leading-relaxed text-kerala-backwater">
              {weddingConfig.story.forever}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
