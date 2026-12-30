"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { weddingData } from "@/data/wedding";
import { CinemaTitleReveal } from "./CinemaTitleReveal";

gsap.registerPlugin(ScrollTrigger);

export function CinemaStory() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const frames = containerRef.current?.querySelectorAll<HTMLImageElement>(".story-film-img");
        frames?.forEach((img) => {
          gsap.fromTo(
            img,
            { scale: 1.09, yPercent: -3 },
            {
              scale: 1,
              yPercent: 3,
              ease: "none",
              scrollTrigger: {
                trigger: img.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            }
          );
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <section
      id="story"
      ref={containerRef}
      className="relative overflow-hidden bg-navy-deep py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-sans text-[10px] font-medium uppercase tracking-[0.42em] text-champagne">
            A Film in Four Reels
          </p>
          <CinemaTitleReveal>
            <h2 className="cinema-title-gold mt-3 font-display text-4xl tracking-[0.16em] uppercase sm:text-6xl">
              Our Story
            </h2>
          </CinemaTitleReveal>
          <p className="mt-4 font-serif text-lg italic text-ivory-muted sm:text-xl">
            Moments collected across Rajasthan’s royal cities before meeting at the lake
          </p>
        </div>

        {/* Widescreen 2.39:1 / editorial cinema stills */}
        <div className="mt-16 space-y-20 sm:mt-24 sm:space-y-28">
          {weddingData.story.map((scene, idx) => (
            <article key={scene.roman} className="group relative">
              {/* Top cinema reel meta */}
              <div className="mb-3 flex items-center justify-between font-sans text-[10px] uppercase tracking-[0.34em] text-champagne/80">
                <span>Scene {scene.roman}</span>
                <span>
                  {scene.year} · {scene.location}
                </span>
              </div>

              {/* Widescreen frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-champagne/25 bg-navy shadow-[0_32px_90px_-30px_rgba(0,0,0,0.9)] sm:aspect-[21/10]">
                <img
                  src={scene.image}
                  alt={scene.imageAlt}
                  loading="lazy"
                  style={{ objectPosition: scene.objectPosition ?? "center center" }}
                  className="story-film-img h-full w-full object-cover will-change-transform"
                />
                {/* Dramatic film grading overlay */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/35 to-transparent"
                />
                {/* Subtle left/right vignette */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-navy-deep/75 via-transparent to-navy-deep/35"
                />

                {/* Editorial overlay caption */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 md:p-12">
                  <div className="max-w-xl">
                    <h3 className="font-display text-2xl tracking-[0.1em] text-ivory uppercase sm:text-3xl md:text-4xl">
                      {scene.title}
                    </h3>
                    <div className="my-3 h-px w-14 bg-champagne/70" />
                    <p className="font-serif text-base leading-relaxed text-ivory/90 sm:text-lg md:text-xl">
                      {scene.caption}
                    </p>
                  </div>
                </div>

                {/* Subtle carved architectural motif badge on desktop alternating corner */}
                <img
                  src={
                    idx % 2 === 0
                      ? weddingData.assets.ornaments.jharokhaSingle
                      : weddingData.assets.ornaments.jharokhaTriple
                  }
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="pointer-events-none absolute right-6 top-6 hidden w-14 opacity-25 transition duration-700 group-hover:opacity-45 md:block lg:w-20"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
