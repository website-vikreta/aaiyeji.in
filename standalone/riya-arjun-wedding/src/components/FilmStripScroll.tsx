"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SITE_CONFIG } from "@/content/site";

export function FilmStripScroll() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const strip = stripRef.current;
      const pinEl = pinWrapperRef.current;
      if (!strip || !pinEl) return;

      const getDistance = () => {
        const containerW = pinEl.clientWidth || 390;
        return Math.max(0, strip.scrollWidth - containerW + 32);
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.8,
          pin: pinEl,
          pinSpacing: false,
          invalidateOnRefresh: true,
        },
      });

      tl.to(strip, {
        x: () => -getDistance(),
        ease: "none",
        duration: 0.88,
      }).to(
        strip,
        {
          y: -24,
          opacity: 0.15,
          ease: "power1.in",
          duration: 0.12,
        },
        0.88
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-gradient-to-b from-cinema-black via-[#150810] to-cinema-black"
      style={{ height: "200svh" }}
      aria-label="Film Strip Storyboard"
    >
      <div
        ref={pinWrapperRef}
        className="flex h-[100svh] w-full flex-col justify-center overflow-hidden py-10"
      >
        <div className="px-5 text-center">
          <p className="font-poppins text-xs uppercase tracking-[0.28em] text-cinema-gold">
            {SITE_CONFIG.filmStrip.overline}
          </p>
          <h2
            className="mt-1 font-bebas tracking-wider text-cinema-cream"
            style={{ fontSize: "clamp(2rem, 8vw, 2.75rem)" }}
          >
            {SITE_CONFIG.filmStrip.title}
          </h2>
          <p className="mt-1 font-playfair text-sm italic text-cinema-pink">
            {SITE_CONFIG.filmStrip.hint}
          </p>
        </div>

        {/* ONE cohesive film strip object */}
        <div className="mt-6 w-full overflow-hidden">
          <div
            ref={stripRef}
            className="film-grain relative inline-flex flex-col border-y-4 border-cinema-gold/40 bg-[#09070B] py-3 pl-5 pr-8 shadow-[0_20px_60px_rgba(0,0,0,0.9)] will-change-transform"
          >
            {/* Top sprocket holes */}
            <div aria-hidden="true" className="sprocket-track mb-3 h-4 w-full opacity-90" />

            {/* Frames row */}
            <div className="flex items-stretch gap-5">
              {SITE_CONFIG.filmStrip.frames.map((frame) => (
                <div
                  key={frame.id}
                  className="flex w-[265px] shrink-0 flex-col rounded-lg border-2 border-cinema-gold/55 bg-cinema-black p-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.75)]"
                  style={{ transform: `rotate(${frame.tiltDeg}deg)` }}
                >
                  <div className="mb-1.5 flex items-center justify-between font-bebas text-xs tracking-[0.2em] text-cinema-gold">
                    <span>FRAME {frame.frameNumber}</span>
                    <span>35MM · KODAK</span>
                  </div>

                  {frame.isSaveTheDate ? (
                    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded border border-cinema-gold/40 bg-gradient-to-br from-cinema-crimson/55 via-cinema-black to-cinema-pink/25 px-4 text-center">
                      <span className="font-poppins text-[10px] uppercase tracking-[0.28em] text-cinema-gold">
                        {SITE_CONFIG.wedding.saveTheDateTitle}
                      </span>
                      <p className="mt-2 font-bebas text-3xl tracking-wider text-cinema-cream">
                        {SITE_CONFIG.couple.displayNames}
                      </p>
                      <p className="mt-1 font-poppins text-sm font-semibold text-cinema-gold">
                        {SITE_CONFIG.wedding.saveTheDateBody}
                      </p>
                      <p className="mt-2 font-playfair text-xs italic text-cinema-cream/85">
                        {SITE_CONFIG.wedding.saveTheDateNote}
                      </p>
                    </div>
                  ) : frame.image ? (
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded border border-cinema-gold/25">
                      <Image
                        src={frame.image}
                        alt={frame.caption}
                        fill
                        loading="lazy"
                        placeholder="blur"
                        sizes="265px"
                        className="object-cover"
                      />
                    </div>
                  ) : null}

                  <div className="mt-2.5 px-1">
                    <h3 className="font-bebas text-xl tracking-wide text-cinema-cream">
                      {frame.caption}
                    </h3>
                    {frame.subcaption && (
                      <p className="font-poppins text-xs leading-snug text-cinema-cream/75">
                        {frame.subcaption}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom sprocket holes */}
            <div aria-hidden="true" className="sprocket-track mt-3 h-4 w-full opacity-90" />
          </div>
        </div>
      </div>
    </section>
  );
}
