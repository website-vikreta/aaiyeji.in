"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronDown } from "lucide-react";
import { railwayData } from "@/data/railway";

gsap.registerPlugin(ScrollTrigger);

function getCountdown() {
  const diff = Math.max(0, new Date(railwayData.dates.weddingIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    mins: Math.floor((diff / (1000 * 60)) % 60),
  };
}

export function JourneyHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const routeRef = useRef<SVGPathElement>(null);
  const [cd, setCd] = useState<{ days: number; hours: number; mins: number } | null>(null);

  useEffect(() => {
    setCd(getCountdown());
    const id = setInterval(() => setCd(getCountdown()), 30000);
    return () => clearInterval(id);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      if (routeRef.current) {
        const len = routeRef.current.getTotalLength();
        gsap.set(routeRef.current, { strokeDasharray: len, strokeDashoffset: len });
        mm.add("(prefers-reduced-motion: no-preference)", () => {
          gsap.to(routeRef.current, { strokeDashoffset: 0, duration: 2.1, ease: "power2.out", delay: 0.2 });
        });
        mm.add("(prefers-reduced-motion: reduce)", () => {
          gsap.set(routeRef.current, { strokeDashoffset: 0 });
        });
      }

      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.to(bgRef.current, {
          scale: 1.12,
          yPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-rail-forest pt-14 text-cream"
    >
      {/* Heritage Indian railway station & vintage train */}
      <img
        ref={bgRef}
        src={railwayData.assets.stationHero}
        alt="Heritage Indian railway station platform with green and rust vintage train at golden sunset"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        fetchPriority="high"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(20,46,38,0.68)_0%,rgba(20,46,38,0.46)_48%,rgba(20,46,38,0.92)_100%)]"
      />

      {/* Center Invitation Composition */}
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-6 py-16 text-center">
        <p className="font-sign text-xs font-semibold uppercase tracking-[0.38em] text-brass-bright sm:text-sm">
          All Aboard For Forever
        </p>

        <h1 className="mt-4 font-serif text-5xl font-bold leading-[1.06] tracking-wide text-cream drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)] sm:text-7xl md:text-[84px]">
          {railwayData.couple.groom} <span className="font-normal italic text-brass-bright">&amp;</span>{" "}
          {railwayData.couple.bride}
        </h1>

        <p className="mt-4 font-sign text-sm uppercase tracking-[0.3em] text-cream/90 sm:text-base">
          Invite You To Celebrate Their Wedding
        </p>

        {/* Animated SVG Railway Route Line connecting Couple -> Jaipur */}
        <div className="my-7 flex w-full max-w-md flex-col items-center">
          <svg viewBox="0 0 360 28" className="h-7 w-full" fill="none" aria-hidden="true">
            <path
              d="M16 14 H344"
              stroke="rgba(220,203,170,0.32)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              ref={routeRef}
              d="M16 14 H344"
              stroke="#D2AE72"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="16" cy="14" r="5" fill="#F3E9D5" stroke="#B18A50" strokeWidth="2" />
            <circle cx="180" cy="14" r="4" fill="#A84D38" stroke="#F3E9D5" strokeWidth="1.5" />
            <circle cx="344" cy="14" r="5" fill="#D2AE72" stroke="#142E26" strokeWidth="2" />
          </svg>
          <div className="flex w-full justify-between font-sign text-[10px] uppercase tracking-[0.22em] text-aged">
            <span>A &amp; M</span>
            <span>{railwayData.dates.weddingDate}</span>
            <span>{railwayData.dates.destinationShort}</span>
          </div>
        </div>

        {/* Live brass countdown ticket badge */}
        {cd && (
          <div className="inline-flex items-center gap-6 rounded-full border border-brass/55 bg-rail-forest/80 px-7 py-3 backdrop-blur-sm">
            {[
              { v: cd.days, l: "Days" },
              { v: cd.hours, l: "Hours" },
              { v: cd.mins, l: "Mins" },
            ].map((x, i) => (
              <div key={x.l} className="flex items-center gap-6">
                {i > 0 && <span className="h-5 w-px bg-brass/40" aria-hidden="true" />}
                <div>
                  <span className="block font-sign text-xl leading-none tracking-[0.12em] text-cream sm:text-2xl">
                    {String(x.v).padStart(2, "0")}
                  </span>
                  <span className="mt-1 block font-sign text-[9px] uppercase tracking-[0.26em] text-brass-bright">
                    {x.l}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        <a
          href="#window"
          className="mt-10 inline-flex flex-col items-center gap-1.5 font-sign text-[11px] uppercase tracking-[0.28em] text-aged transition hover:text-cream"
        >
          <span>Look Out the Window</span>
          <ChevronDown className="h-4 w-4 text-brass-bright" />
        </a>
      </div>
    </section>
  );
}
