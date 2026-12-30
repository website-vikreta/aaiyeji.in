"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { journalData } from "@/data/wedding";
import { EditorialReveal } from "./EditorialReveal";

gsap.registerPlugin(ScrollTrigger);

/**
 * Signature Horizontal Editorial Journey:
 * - Desktop (>= 1024px): ScrollTrigger pins the magazine spread track and translates
 *   vertically into a tactile horizontal flip across all 4 story chapters.
 * - Tablet / Mobile (< 1024px): Native touch horizontal snap-scroll carousel (no scroll-jacking!).
 */
export function HorizontalStory() {
  const wrapRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const track = trackRef.current;
        if (!track) return;
        const getScrollDist = () => Math.max(0, track.scrollWidth - window.innerWidth);

        gsap.to(track, {
          x: () => -getScrollDist(),
          ease: "none",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top top",
            end: () => `+=${getScrollDist() + 200}`,
            pin: true,
            scrub: 0.7,
            invalidateOnRefresh: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  return (
    <section id="story" ref={wrapRef} className="relative overflow-hidden bg-cream">
      {/* Horizontal track: native snap scroll on mobile/tablet, GSAP pinned slide on desktop */}
      <div
        ref={trackRef}
        className="flex snap-x snap-mandatory overflow-x-auto lg:w-max lg:snap-none lg:overflow-visible will-change-transform"
      >
        {/* Intro Title Panel */}
        <div className="relative flex min-h-[78svh] w-[88vw] shrink-0 snap-center flex-col justify-between border-r-2 border-ink/15 bg-cobalt p-8 text-cream sm:w-[70vw] sm:p-12 lg:min-h-[100svh] lg:w-[44vw] lg:p-16">
          <div className="flex items-center justify-between font-sans text-[10px] font-bold uppercase tracking-[0.26em] text-butter">
            <span>Feature Essay</span>
            <span>pp. 03–06</span>
          </div>

          <div className="relative my-auto py-8">
            <img
              src={journalData.assets.cutouts.birdBlue}
              alt=""
              aria-hidden="true"
              className="cutout-shadow mb-6 w-20 animate-glide-bird sm:w-24"
            />
            <EditorialReveal>
              <h2 className="font-serif text-5xl font-semibold leading-[0.94] sm:text-6xl xl:text-7xl">
                Our Story
                <br />
                <span className="font-light italic text-butter">in four plates</span>
              </h2>
            </EditorialReveal>
            <p className="mt-6 max-w-sm font-sans text-sm leading-[1.8] text-cream/85">
              From a crowded kala-ghoda risograph print fair to an eighteenth-century hilltop fort , 
              scroll right to flip through our favourite pages together.
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-cream/25 pt-4 font-script text-2xl text-butter">
            <span>keep turning →</span>
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-cream/75 lg:hidden">
              Swipe
            </span>
          </div>
        </div>

        {/* 4 Magazine Spread Chapters */}
        {journalData.story.map((ch) => (
          <article
            key={ch.num}
            className="relative flex min-h-[78svh] w-[92vw] shrink-0 snap-center flex-col justify-between overflow-hidden border-r-2 border-ink/15 p-7 sm:w-[82vw] sm:p-12 lg:min-h-[100svh] lg:w-[74vw] lg:p-14 xl:w-[66vw]"
          >
            {/* Handmade paper texture backdrop */}
            <img
              src={ch.paperBg}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-55"
            />
            <div className="relative z-10 flex items-center justify-between border-b border-ink/20 pb-3">
              <span
                className="rounded-full px-3 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.22em]"
                style={{ backgroundColor: ch.accentBg, color: ch.accentText }}
              >
                Plate {ch.num} · {ch.year}
              </span>
              <span className="font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-ink">
                {ch.place}
              </span>
            </div>

            <div className="relative z-10 my-auto grid grid-cols-1 items-center gap-7 py-6 md:grid-cols-12 md:gap-10">
              <div className="relative md:col-span-7">
                <div className="relative border-2 border-ink bg-cream p-2.5 shadow-[8px_8px_0px_#231E1A] sm:p-3">
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    <img
                      src={ch.image}
                      alt={ch.imageAlt}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <img
                  src={ch.sticker}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="cutout-shadow pointer-events-none absolute -bottom-7 -right-4 hidden w-20 animate-bob-gentle sm:block md:w-24"
                />
              </div>

              <div className="md:col-span-5">
                <p className="font-script text-2xl text-terracotta sm:text-3xl">
                  “{ch.annotation}”
                </p>
                <h3 className="mt-2 font-serif text-3xl font-semibold leading-[1.05] text-ink sm:text-4xl xl:text-5xl">
                  {ch.headline}
                </h3>
                <p className="mt-5 font-sans text-sm leading-[1.82] text-ink/90 sm:text-[15px]">
                  {ch.body}
                </p>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-ink-soft">
              <span>{journalData.publication}</span>
              <span>{ch.num} / 04</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
