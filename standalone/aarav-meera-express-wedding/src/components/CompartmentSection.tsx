"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";
import { railwayData } from "@/data/railway";

export function CompartmentSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], [-18, 22]);
  const tagY = useTransform(scrollYProgress, [0, 1], [16, -24]);

  return (
    <section
      id="compartment"
      ref={ref}
      className="relative overflow-hidden border-y border-brass/30 bg-[#1B2B23] py-24 text-cream sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Wooden Framed Compartment Image + Hanging Transparent Luggage Tag */}
          <div className="relative lg:col-span-7">
            <div className="relative overflow-hidden rounded-2xl border-[10px] border-[#3C2518] bg-[#1A100A] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.65),inset_0_0_0_2px_rgba(177,138,80,0.55)]">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <m.img
                  src={railwayData.assets.compartment}
                  alt="Vintage walnut wooden Indian train compartment with emerald velvet sofa, brass lamps, and luggage rack"
                  style={{ y: imgY, scale: 1.08 }}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Real transparent luggage tag cutout gently drifting */}
            <m.img
              src={railwayData.assets.tickets.tagLuggage}
              alt=""
              aria-hidden="true"
              style={{ y: tagY }}
              className="pointer-events-none absolute -bottom-10 -right-2 hidden w-24 rotate-6 drop-shadow-[0_14px_24px_rgba(0,0,0,0.55)] sm:block md:-right-8 md:w-28"
            />
          </div>

          {/* Personal Note from the Couple */}
          <div className="lg:col-span-5">
            <p className="font-sign text-xs font-semibold uppercase tracking-[0.34em] text-brass-bright">
              First Class Coupe · Coach A1
            </p>
            <h2 className="mt-2 font-serif text-4xl font-bold text-cream sm:text-5xl">
              {railwayData.compartment.heading}
            </h2>
            <p className="mt-2 font-serif text-lg italic text-aged">
              {railwayData.compartment.subheading}
            </p>
            <div className="my-6 h-px w-20 bg-brass/70" />
            <p className="font-serif text-lg leading-[1.85] text-cream/90">
              “{railwayData.compartment.note}”
            </p>
            <p className="mt-6 font-sign text-xs font-semibold uppercase tracking-[0.28em] text-brass-bright">
              — {railwayData.compartment.signature}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
