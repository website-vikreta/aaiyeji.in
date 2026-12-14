import React from "react";
import { UTSAV_DATA } from "@/data/utsavData";

export function StorySection() {
  return (
    <section
      id="story"
      className="sandstone-surface relative overflow-hidden py-20 md:py-28"
    >
      {/* Decorative Bougainvillea Sprig */}
      <img
        src="/images/bougainvillea-branch.webp"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 top-6 hidden w-56 opacity-75 mix-blend-multiply lg:block"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center">
          <img
            src="/images/gold-lotus-crest.webp"
            alt=""
            aria-hidden="true"
            className="mx-auto mb-3 h-16 w-auto object-contain mix-blend-multiply"
          />
          <p className="font-sans-body text-xs font-bold uppercase tracking-[0.28em] text-[#E04826]">
            {UTSAV_DATA.story.overline}
          </p>
          <h2
            className="font-display mt-2 font-bold text-[#064245]"
            style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
          >
            {UTSAV_DATA.story.title}
          </h2>
          <p className="font-sans-body mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#1B2347]/80 sm:text-base">
            {UTSAV_DATA.story.intro}
          </p>
        </div>

        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12">
          {/* Left Character Illustration + Peacock Plate */}
          <div className="relative lg:col-span-6">
            <div className="overflow-hidden rounded-3xl border-2 border-[#EE9B00]/60 bg-white p-2 shadow-2xl">
              <img
                src="/images/couple-portrait-arch.webp"
                alt="Tara and Kabir realistic wedding character illustration"
                className="aspect-[4/3] w-full rounded-2xl object-cover object-top"
              />
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4 rounded-2xl border border-[#EE9B00]/40 bg-[#FFFDF8] p-4 shadow-md">
              <div>
                <p className="font-display text-lg font-bold text-[#C2185B]">
                  {UTSAV_DATA.couple.brideFull}
                </p>
                <p className="font-sans-body mt-0.5 text-xs text-[#1B2347]/75">
                  {UTSAV_DATA.couple.brideParents}
                </p>
              </div>
              <div className="border-l border-[#EE9B00]/35 pl-4">
                <p className="font-display text-lg font-bold text-[#0B6E6E]">
                  {UTSAV_DATA.couple.groomFull}
                </p>
                <p className="font-sans-body mt-0.5 text-xs text-[#1B2347]/75">
                  {UTSAV_DATA.couple.groomParents}
                </p>
              </div>
            </div>
          </div>

          {/* Right Narrative + Royal Peacock Illustration */}
          <div className="space-y-6 lg:col-span-6 lg:pl-6">
            <div className="rounded-2xl border-l-4 border-[#E04826] bg-white/75 p-5 shadow-sm">
              <h3 className="font-display text-2xl font-bold text-[#064245]">
                {UTSAV_DATA.story.firstChapterTitle}
              </h3>
              <p className="font-sans-body mt-2 text-sm leading-relaxed text-[#1B2347]/85 sm:text-base">
                {UTSAV_DATA.story.firstChapterBody}
              </p>
            </div>

            <div className="rounded-2xl border-l-4 border-[#0B6E6E] bg-white/75 p-5 shadow-sm">
              <h3 className="font-display text-2xl font-bold text-[#C2185B]">
                {UTSAV_DATA.story.secondChapterTitle}
              </h3>
              <p className="font-sans-body mt-2 text-sm leading-relaxed text-[#1B2347]/85 sm:text-base">
                {UTSAV_DATA.story.secondChapterBody}
              </p>
            </div>

            <div className="flex flex-col items-center gap-4 pt-2 sm:flex-row">
              <img
                src="/images/peacock-roses.webp"
                alt="Royal peacock and pink roses illustration"
                className="h-28 w-28 shrink-0 rounded-2xl object-contain mix-blend-multiply"
              />
              <blockquote className="font-display text-xl italic leading-relaxed text-[#064245]">
                {UTSAV_DATA.story.quote}
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
