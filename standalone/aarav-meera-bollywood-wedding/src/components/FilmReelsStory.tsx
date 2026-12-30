"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { premiereData } from "@/data/wedding";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

/**
 * Horizontal Love Story in 35mm Film Reels:
 * - Desktop (>= 1024px): ScrollTrigger pins and translates the film strip horizontally,
 *   dynamically updating the active chapter title & timecode!
 * - Mobile / Tablet: Clean native horizontal snap-scroll reel with zero scroll-jacking.
 */
export function FilmReelsStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current;
        if (!track) return;
        const getDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 80);

        gsap.to(track, {
          x: () => -getDist(),
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: () => `+=${getDist() + 260}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const idx = Math.min(
                premiereData.storyReels.length - 1,
                Math.floor(self.progress * premiereData.storyReels.length)
              );
              setActiveIdx(idx);
            },
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const active = premiereData.storyReels[activeIdx];

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden border-y border-gold/20 bg-burgundy-dark py-20 lg:py-0"
    >
      {/* Subtle decorative 35mm celluloid ribbon */}
      <img
        src={premiereData.assets.filmStripsAlpha}
        alt=""
        aria-hidden="true"
        loading="lazy"
        className="pointer-events-none absolute -top-12 right-0 hidden w-[560px] opacity-15 mix-blend-screen lg:block"
      />

      {/* Dynamic Chapter Title Header */}
      <div className="relative z-10 mx-auto mb-10 flex w-full max-w-7xl flex-col gap-2 px-6 sm:flex-row sm:items-end sm:justify-between sm:px-10">
        <div>
          <p className="font-condensed text-[11px] uppercase tracking-[0.38em] text-gold">
            Our Story · A Love Story in Film Reels
          </p>
          <h2 className="marquee-gold-text mt-2 font-serif text-4xl font-semibold sm:text-5xl">
            {active.title}
          </h2>
        </div>
        <div className="font-condensed text-xs uppercase tracking-[0.3em] text-champagne/80">
          {active.scene} · TC {active.timecode}
        </div>
      </div>

      {/* Horizontal 35mm Film Strip Track */}
      <div className="relative w-full border-y border-gold/25 bg-[#0B0608] py-4">
        {/* Top sprocket perforations */}
        <div className="sprocket-track mb-4 h-4 w-full" aria-hidden="true" />

        <div
          ref={trackRef}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-2 lg:w-max lg:snap-none lg:gap-10 lg:overflow-visible lg:px-12 will-change-transform"
        >
          {premiereData.storyReels.map((reel, idx) => (
            <article
              key={reel.scene}
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "group w-[86vw] shrink-0 snap-center cursor-pointer border bg-cinema p-4 transition duration-500 sm:w-[68vw] lg:w-[48vw] xl:w-[42vw]",
                activeIdx === idx ? "border-gold/75" : "border-gold/25 hover:border-gold/55"
              )}
            >
              <div className="mb-2.5 flex items-center justify-between font-condensed text-[10px] uppercase tracking-[0.28em] text-gold/85">
                <span>{reel.scene}</span>
                <span>{reel.subtitle}</span>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden border border-gold/15 bg-black">
                <img
                  src={reel.image}
                  alt={reel.title}
                  loading="lazy"
                  style={{ objectPosition: reel.objectPosition }}
                  className={cn(
                    "h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]",
                    reel.gradeClass
                  )}
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cinema/70 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 font-condensed text-[10px] tracking-[0.26em] text-champagne/85">
                  {reel.timecode}:08
                </span>
              </div>

              <div className="mt-4">
                <h3 className="font-serif text-2xl font-medium text-ivory sm:text-3xl">
                  {reel.title}
                </h3>
                <p className="mt-2 font-sans text-xs leading-relaxed text-champagne/75 sm:text-sm">
                  {reel.caption}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom sprocket perforations */}
        <div className="sprocket-track mt-4 h-4 w-full" aria-hidden="true" />
      </div>

      {/* Chapter indicator pills */}
      <div className="relative z-10 mt-7 flex items-center justify-center gap-3 px-6">
        {premiereData.storyReels.map((r, idx) => (
          <span
            key={r.scene}
            className={cn(
              "h-1.5 rounded-full transition-all duration-300",
              activeIdx === idx ? "w-10 bg-gold" : "w-3 bg-gold/30"
            )}
          />
        ))}
      </div>
    </section>
  );
}
