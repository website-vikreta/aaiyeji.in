import { weddingConfig } from "../data/weddingConfig";
import { SectionTransition } from "../components/SectionTransition";

export function OurStory() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-ivory py-24 text-obsidian md:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">
        <SectionTransition>
          <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.32em] text-crimson">
            {weddingConfig.story.overline}
          </p>
          <h2
            className="mt-3 max-w-3xl font-display font-normal leading-[1.04] text-obsidian"
            style={{ fontSize: "clamp(2.4rem, 5.5vw, 4.4rem)" }}
          >
            {weddingConfig.story.headline}
          </h2>
        </SectionTransition>

        {/* Asymmetric Visual Narrative (no profile cards) */}
        <div className="mt-14 grid items-start gap-12 lg:grid-cols-12">
          {/* Large Bride Portrait */}
          <SectionTransition className="lg:col-span-6">
            <figure className="overflow-hidden">
              <img
                src={weddingConfig.assets.bridePortrait}
                alt="Editorial portrait of the bride in crimson and antique gold"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
              />
              <figcaption className="mt-3 font-sans text-[11px] uppercase tracking-[0.24em] text-muted-brown">
                01 / {weddingConfig.couple.bride}
              </figcaption>
            </figure>
          </SectionTransition>

          {/* Editorial Narrative + Contrasting Groom Portrait */}
          <div className="space-y-10 lg:col-span-6 lg:pt-12">
            <SectionTransition delay={0.1}>
              <p className="font-serif text-2xl italic leading-relaxed text-burgundy sm:text-3xl">
                {weddingConfig.story.quote}
              </p>
              <p className="mt-6 font-sans text-sm leading-relaxed text-muted-brown sm:text-base">
                {weddingConfig.story.introduction}
              </p>
            </SectionTransition>

            <SectionTransition delay={0.15} className="grid gap-6 border-t border-muted-brown/20 pt-6 sm:grid-cols-2">
              <div>
                <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-crimson">
                  How They Met
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-muted-brown">
                  {weddingConfig.story.howWeMet}
                </p>
              </div>
              <div>
                <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-crimson">
                  The Journey
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-muted-brown">
                  {weddingConfig.story.journey}
                </p>
              </div>
            </SectionTransition>

            <SectionTransition delay={0.2}>
              <figure className="ml-auto max-w-md overflow-hidden">
                <img
                  src={weddingConfig.assets.groomEditorial}
                  alt="Editorial portrait of the groom in ivory sherwani and burgundy shawl"
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                />
                <figcaption className="mt-3 font-sans text-[11px] uppercase tracking-[0.24em] text-muted-brown">
                  02 / {weddingConfig.couple.groom}
                </figcaption>
              </figure>
            </SectionTransition>
          </div>
        </div>

        {/* Full-width Intimate Couple Frame */}
        <SectionTransition className="mt-20">
          <div className="grid items-center gap-8 bg-champagne/45 p-6 sm:p-10 lg:grid-cols-12">
            <div className="overflow-hidden lg:col-span-7">
              <img
                src={weddingConfig.assets.coupleCinematic}
                alt="Intimate cinematic photograph of the couple"
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="space-y-4 lg:col-span-5 lg:pl-4">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-crimson">
                The Engagement &amp; Note to Guests
              </p>
              <p className="font-sans text-sm leading-relaxed text-obsidian/85 sm:text-base">
                {weddingConfig.story.engagement}
              </p>
              <p className="font-serif text-lg italic leading-relaxed text-burgundy">
                {weddingConfig.story.guestMessage}
              </p>
            </div>
          </div>
        </SectionTransition>
      </div>
    </section>
  );
}
