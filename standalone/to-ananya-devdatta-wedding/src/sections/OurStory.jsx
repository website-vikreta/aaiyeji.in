import { weddingConfig } from "../data/weddingConfig";
import { SectionWrapper } from "../components/SectionWrapper";
import { OrnamentalDivider } from "../components/OrnamentalDivider";

export function OurStory() {
  return (
    <SectionWrapper id="story" parchment>
      <div className="text-center">
        <p className="font-sans text-xs font-semibold uppercase tracking-[0.28em] text-peshwa-emerald">
          {weddingConfig.story.overline}
        </p>
        <h2
          className="mt-3 font-serif font-semibold text-peshwa-forest"
          style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
        >
          {weddingConfig.story.title}
        </h2>
        <OrnamentalDivider />
      </div>

      {/* Asymmetrical Editorial Split */}
      <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
        {/* Left Visual Collage: Courtyard + Bride & Groom Illustrations */}
        <div className="relative lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-peshwa-gold/40 shadow-xl">
            <img
              src={weddingConfig.assets.palaceCourtyard}
              alt="Illustrated Maharashtrian palace courtyard"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="flex flex-col items-center">
              <img
                src={weddingConfig.assets.brideIllustration}
                alt={`${weddingConfig.couple.brideFull} illustration`}
                loading="lazy"
                className="h-48 w-auto object-contain drop-shadow-md sm:h-56"
              />
              <span className="mt-2 font-serif text-xl font-semibold text-peshwa-forest">
                {weddingConfig.couple.brideFull}
              </span>
            </div>
            <div className="flex flex-col items-center">
              <img
                src={weddingConfig.assets.groomIllustration}
                alt={`${weddingConfig.couple.groomFull} illustration`}
                loading="lazy"
                className="h-48 w-auto object-contain drop-shadow-md sm:h-56"
              />
              <span className="mt-2 font-serif text-xl font-semibold text-peshwa-forest">
                {weddingConfig.couple.groomFull}
              </span>
            </div>
          </div>
        </div>

        {/* Right Storytelling Column (no boxy cards) */}
        <div className="space-y-7 lg:col-span-6 lg:pl-6">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-peshwa-plum">
              The Beginning
            </h3>
            <p className="mt-2 font-sans text-sm leading-relaxed text-peshwa-forest/85 sm:text-base">
              {weddingConfig.story.introduction}
            </p>
          </div>

          <div className="border-l-2 border-peshwa-gold/70 pl-5">
            <h3 className="font-serif text-2xl font-semibold text-peshwa-plum">
              How We Met
            </h3>
            <p className="mt-1.5 font-sans text-sm leading-relaxed text-peshwa-forest/85 sm:text-base">
              {weddingConfig.story.howWeMet}
            </p>
          </div>

          <div>
            <h3 className="font-serif text-2xl font-semibold text-peshwa-plum">
              The Journey &amp; Engagement
            </h3>
            <p className="mt-1.5 font-sans text-sm leading-relaxed text-peshwa-forest/85 sm:text-base">
              {weddingConfig.story.journey}
            </p>
            <p className="mt-2 font-sans text-sm leading-relaxed text-peshwa-forest/85 sm:text-base">
              {weddingConfig.story.engagement}
            </p>
          </div>

          <blockquote className="pt-2 font-serif text-xl italic leading-relaxed text-peshwa-plum sm:text-2xl">
            {weddingConfig.story.coupleMessage}
          </blockquote>
        </div>
      </div>
    </SectionWrapper>
  );
}
