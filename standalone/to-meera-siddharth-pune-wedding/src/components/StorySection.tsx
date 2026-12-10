import React from "react";
import { WEDDING_DATA } from "@/data/weddingData";
import {
  BrideVignetteArt,
  GroomVignetteArt,
  HeritageWadaArtwork,
  OrnamentalDivider,
} from "@/components/RomanticArtworks";

export function StorySection() {
  return (
    <section
      id="story"
      className="parchment-surface relative overflow-hidden py-20 md:py-28"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <p className="font-sans-editorial text-xs font-semibold uppercase tracking-[0.28em] text-[#3C5147]">
            {WEDDING_DATA.story.overline}
          </p>
          <h2
            className="font-serif-display mt-3 font-semibold text-[#102D25]"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
          >
            {WEDDING_DATA.story.title}
          </h2>
          <OrnamentalDivider />
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
          {/* Left Visual Column: Courtyard Plate + Individual Vignettes */}
          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#C5A36A]/45 shadow-xl">
              <HeritageWadaArtwork className="aspect-[4/3] w-full object-cover" />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="flex flex-col items-center text-center">
                <BrideVignetteArt className="h-48 w-auto drop-shadow-md sm:h-56" />
                <span className="font-serif-display mt-2.5 text-xl font-semibold text-[#102D25]">
                  {WEDDING_DATA.couple.brideFull}
                </span>
                <span className="font-sans-editorial mt-0.5 text-[11px] text-[#3C5147]">
                  {WEDDING_DATA.couple.brideParents}
                </span>
              </div>

              <div className="flex flex-col items-center text-center">
                <GroomVignetteArt className="h-48 w-auto drop-shadow-md sm:h-56" />
                <span className="font-serif-display mt-2.5 text-xl font-semibold text-[#102D25]">
                  {WEDDING_DATA.couple.groomFull}
                </span>
                <span className="font-sans-editorial mt-0.5 text-[11px] text-[#3C5147]">
                  {WEDDING_DATA.couple.groomParents}
                </span>
              </div>
            </div>
          </div>

          {/* Right Narrative Column */}
          <div className="space-y-7 lg:col-span-6 lg:pl-6">
            <div>
              <h3 className="font-serif-display text-2xl font-semibold text-[#24162D]">
                The Beginning
              </h3>
              <p className="font-sans-editorial mt-2 text-sm leading-relaxed text-[#102D25]/85 sm:text-base">
                {WEDDING_DATA.story.introduction}
              </p>
            </div>

            <div className="border-l-2 border-[#C5A36A]/75 pl-5">
              <h3 className="font-serif-display text-2xl font-semibold text-[#24162D]">
                How We Met
              </h3>
              <p className="font-sans-editorial mt-1.5 text-sm leading-relaxed text-[#102D25]/85 sm:text-base">
                {WEDDING_DATA.story.howWeMet}
              </p>
            </div>

            <div>
              <h3 className="font-serif-display text-2xl font-semibold text-[#24162D]">
                The Journey &amp; Engagement
              </h3>
              <p className="font-sans-editorial mt-1.5 text-sm leading-relaxed text-[#102D25]/85 sm:text-base">
                {WEDDING_DATA.story.journey}
              </p>
              <p className="font-sans-editorial mt-2.5 text-sm leading-relaxed text-[#102D25]/85 sm:text-base">
                {WEDDING_DATA.story.engagement}
              </p>
            </div>

            <blockquote className="font-serif-display pt-2 text-xl italic leading-relaxed text-[#24162D] sm:text-2xl">
              {WEDDING_DATA.story.coupleMessage}
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
