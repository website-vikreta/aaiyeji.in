"use client";

import { useRef } from "react";
import { m, useScroll, useSpring } from "motion/react";
import { weddingConfig } from "@/data/wedding";
import { GoldDivider } from "./GoldDivider";
import { TextMaskReveal, WatercolorReveal } from "./WatercolorReveal";
import { cn } from "@/lib/utils";

/**
 * Editorial storytelling section inspired by Aceternity UI's Timeline/TracingBeam pattern,
 * completely restyled as a 1px antique-gold silk thread connecting watercolor story vignettes.
 */
export function OurStory() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });
  const threadScaleY = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <section
      id="story"
      className="relative overflow-hidden bg-parchment/45 py-24 sm:py-32"
    >
      {/* Subtle botanical sprig accents */}
      <img
        src={weddingConfig.assets.botanical.eucalyptus}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-24 hidden w-28 -rotate-12 opacity-45 md:block lg:w-36"
      />
      <img
        src={weddingConfig.assets.botanical.blushSprig}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 right-6 hidden w-24 rotate-12 opacity-50 md:block lg:w-32"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.34em] text-sage-deep sm:text-[11px]">
            How It Began
          </p>
          <TextMaskReveal>
            <h2 className="mt-2 font-script text-5xl text-espresso sm:text-6xl md:text-7xl">
              Our Story
            </h2>
          </TextMaskReveal>
          <p className="mt-3 font-serif text-lg italic leading-relaxed text-espresso-muted sm:text-xl">
            Four chapters across the pink, lake, and desert cities of Rajasthan
          </p>
          <GoldDivider variant="lotus" className="pt-4" />
        </div>

        {/* Vertical antique-gold silk thread timeline */}
        <div ref={timelineRef} className="relative mt-12 sm:mt-16">
          {/* Base hairline thread */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-5 top-4 w-px bg-gold/25 md:left-1/2 md:-translate-x-1/2"
          />
          {/* Scroll-linked drawn gold thread */}
          <m.div
            aria-hidden="true"
            style={{ scaleY: threadScaleY }}
            className="absolute bottom-4 left-5 top-4 w-[1.5px] origin-top bg-gradient-to-b from-gold via-marigold to-blush md:left-1/2 md:-translate-x-1/2"
          />

          <div className="space-y-16 sm:space-y-24">
            {weddingConfig.story.map((chapter, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <article
                  key={chapter.year}
                  className="relative grid grid-cols-1 items-center gap-8 pl-12 md:grid-cols-2 md:gap-14 md:pl-0"
                >
                  {/* Milestone lotus diamond node */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 top-2 z-10 flex h-4 w-4 -translate-x-1/2 rotate-45 items-center justify-center border border-gold bg-ivory md:left-1/2 md:top-1/2 md:-translate-y-1/2"
                  >
                    <span className="h-1.5 w-1.5 bg-gold" />
                  </div>

                  {/* Illustration Plate */}
                  <div
                    className={cn(
                      "flex justify-center",
                      reversed ? "md:order-2 md:justify-start" : "md:order-1 md:justify-end"
                    )}
                  >
                    <div className="relative w-full max-w-md rounded-2xl border border-gold/25 bg-ivory/80 p-4 shadow-card sm:p-6">
                      <span className="mb-2 block font-sans text-[10px] uppercase tracking-[0.28em] text-espresso-soft">
                        Chapter 0{idx + 1} · {chapter.location}
                      </span>
                      <WatercolorReveal
                        src={chapter.artwork}
                        alt={chapter.artworkAlt}
                        className="mx-auto max-w-sm"
                      />
                    </div>
                  </div>

                  {/* Story Copy */}
                  <div
                    className={cn(
                      "flex flex-col",
                      reversed ? "md:order-1 md:items-end md:text-right" : "md:order-2 md:items-start md:text-left"
                    )}
                  >
                    <span className="font-display text-xs uppercase tracking-[0.32em] text-gold-deep">
                      {chapter.year} · {chapter.location}
                    </span>
                    <h3 className="mt-2 font-serif text-3xl font-medium text-espresso sm:text-4xl">
                      {chapter.title}
                    </h3>
                    <div
                      className={cn(
                        "my-4 h-px w-16 bg-gold/60",
                        reversed && "md:ml-auto"
                      )}
                    />
                    <p className="max-w-md font-serif text-lg leading-[1.78] text-espresso-muted">
                      {chapter.narrative}
                    </p>
                    <blockquote
                      className={cn(
                        "mt-5 max-w-sm border-gold/45 font-serif text-base italic leading-relaxed text-sage-deep",
                        reversed
                          ? "border-l-2 pl-4 md:border-l-0 md:border-r-2 md:pl-0 md:pr-4"
                          : "border-l-2 pl-4"
                      )}
                    >
                      “{chapter.quote}”
                    </blockquote>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
