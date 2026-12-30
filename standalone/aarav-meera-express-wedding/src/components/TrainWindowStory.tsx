"use client";

import { useRef, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { railwayData } from "@/data/railway";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

/**
 * Our Story — Through the Train Window:
 * A fixed wooden railway window frame with brass railing whose countryside view
 * changes smoothly across 4 chapters as visitors scroll (desktop) or tap (mobile).
 */
export function TrainWindowStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: "top top",
          end: "+=2200",
          pin: true,
          scrub: 0.4,
          onUpdate: (self) => {
            const next = Math.min(
              railwayData.windowChapters.length - 1,
              Math.floor(self.progress * railwayData.windowChapters.length)
            );
            setIdx(next);
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const current = railwayData.windowChapters[idx];

  return (
    <section
      id="window"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden border-y border-brass/30 bg-rail-forest py-20 text-cream lg:py-0"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="font-sign text-xs font-semibold uppercase tracking-[0.34em] text-brass-bright">
              Our Story · Through the Train Window
            </p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-cream sm:text-5xl">
              {current.label}
            </h2>
          </div>
          <span className="font-sign text-xs uppercase tracking-[0.26em] text-aged">
            {current.milepost}
          </span>
        </div>

        {/* Wooden Heritage Train Window Frame */}
        <div className="relative overflow-hidden rounded-[26px] border-[12px] border-[#3C2518] bg-[#1F120B] shadow-[0_32px_90px_-24px_rgba(0,0,0,0.8),inset_0_0_0_2px_rgba(177,138,80,0.65)] sm:border-[18px]">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] sm:aspect-[16/8.6]">
            <AnimatePresence mode="wait">
              <m.img
                key={current.id}
                src={current.image}
                alt={current.title}
                initial={{ opacity: 0.25, scale: 1.06, x: 18 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0.15, x: -18 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ objectPosition: current.position }}
                className={cn("h-full w-full object-cover", current.filter)}
              />
            </AnimatePresence>

            {/* Scrim for caption readability */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120B07]/90 via-[#120B07]/25 to-transparent" />

            {/* Iconic horizontal brass train-window safety bar */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-[26%] h-2 bg-gradient-to-b from-[#E5C98B] via-[#B18A50] to-[#6E5126] shadow-[0_4px_10px_rgba(0,0,0,0.5)]"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[26%] left-0 h-5 w-3 translate-y-1.5 rounded-r bg-brass-deep"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-[26%] right-0 h-5 w-3 translate-y-1.5 rounded-l bg-brass-deep"
            />

            {/* Window Caption */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
              <AnimatePresence mode="wait">
                <m.div
                  key={current.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35 }}
                >
                  <h3 className="font-serif text-xl font-bold text-cream sm:text-3xl">
                    {current.title}
                  </h3>
                  <p className="mt-1.5 max-w-2xl font-sans text-xs leading-relaxed text-aged sm:text-sm">
                    {current.caption}
                  </p>
                </m.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Interactive Milepost Controls (great for mobile & direct jump!) */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
          {railwayData.windowChapters.map((ch, i) => {
            const active = i === idx;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setIdx(i)}
                className={cn(
                  "rounded-lg border px-3 py-2.5 text-left transition",
                  active
                    ? "border-brass bg-rail text-cream"
                    : "border-brass/25 bg-rail-forest/60 text-aged hover:border-brass/60 hover:text-cream"
                )}
              >
                <span className="block font-sign text-[10px] uppercase tracking-[0.22em] text-brass-bright">
                  0{i + 1} · {ch.milepost.split("·")[1]?.trim()}
                </span>
                <span className="mt-0.5 block truncate font-serif text-xs sm:text-sm">
                  {ch.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
