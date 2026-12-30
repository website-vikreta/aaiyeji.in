"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { FastForward, TrainFront } from "lucide-react";
import { railwayData } from "@/data/railway";
import { SplitFlapRow } from "./SplitFlapBoard";

interface OpeningDepartureProps {
  open: boolean;
  onBoard: () => void;
}

/**
 * Heritage Indian Railway Departure Board Opening:
 * - Aged cream backdrop with antique brass station clock (sweeping hand)
 * - Mechanical split-flap departure board revealing train, passengers, destination, and date
 * - Vintage passenger train smoothly approaching the platform
 * - Explicit z-index & pointer-events safety so "BOARD THE LOVE EXPRESS" works instantaneously!
 */
export function OpeningDeparture({ open, onBoard }: OpeningDepartureProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trainRef = useRef<HTMLDivElement>(null);
  const [boardActive, setBoardActive] = useState(false);
  const [boarding, setBoarding] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useGSAP(
    () => {
      if (open) return;
      setBoarding(false);
      setBoardActive(true);
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReduced) {
        gsap.set(trainRef.current, { xPercent: 0, opacity: 1 });
        return;
      }

      gsap.fromTo(
        trainRef.current,
        { xPercent: -18, opacity: 0 },
        { xPercent: 0, opacity: 1, duration: 1.8, delay: 0.7, ease: "power3.out" }
      );
    },
    { scope: rootRef, dependencies: [open] }
  );

  const handleBoard = () => {
    if (boarding) return;
    setBoarding(true);
    if (!rootRef.current) {
      document.body.style.overflow = "";
      onBoard();
      return;
    }
    gsap.to(rootRef.current, {
      opacity: 0,
      y: -14,
      duration: 0.5,
      ease: "power2.inOut",
      onComplete: () => {
        document.body.style.overflow = "";
        onBoard();
      },
    });
  };

  if (open) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="The Love Express departure board"
      className="aged-paper fixed inset-0 z-[100] flex flex-col justify-between overflow-y-auto px-5 py-6 sm:px-8 sm:py-8"
    >
      {/* Top Heritage Station Bar + Clock */}
      <div className="relative z-20 mx-auto flex w-full max-w-5xl items-center justify-between border-b-2 border-rail/25 pb-4">
        <div className="flex items-center gap-3">
          {/* Animated Antique Station Clock */}
          <div
            aria-hidden="true"
            className="relative flex h-12 w-12 items-center justify-center rounded-full border-2 border-brass bg-cream shadow-sm sm:h-14 sm:w-14"
          >
            <span className="absolute top-1 h-1 w-0.5 bg-rail-forest" />
            <span className="absolute bottom-1 h-1 w-0.5 bg-rail-forest" />
            <span className="absolute left-1 h-0.5 w-1 bg-rail-forest" />
            <span className="absolute right-1 h-0.5 w-1 bg-rail-forest" />
            <span className="absolute h-3.5 w-[2px] origin-bottom -translate-y-1.5 rotate-[315deg] rounded bg-rail-forest" />
            <span className="absolute h-4.5 w-[1.5px] origin-bottom -translate-y-2 animate-clock-sweep rounded bg-rust" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-brass-deep" />
          </div>
          <div>
            <p className="font-sign text-xs font-bold uppercase tracking-[0.26em] text-rust">
              Indian Heritage Railways · {railwayData.trainNumber}
            </p>
            <p className="font-serif text-sm italic text-rail-forest/80">
              Platform 01 · Departure Lounge
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleBoard}
          className="inline-flex items-center gap-1.5 rounded-full border border-rail/30 bg-cream px-4 py-1.5 font-sign text-[11px] font-semibold uppercase tracking-[0.2em] text-rail transition hover:border-rail hover:bg-rail hover:text-cream"
        >
          <span>Skip</span>
          <FastForward className="h-3 w-3" />
        </button>
      </div>

      {/* Center Mechanical Departure Board */}
      <div className="relative z-20 mx-auto my-6 w-full max-w-4xl">
        <div className="overflow-hidden rounded-xl border-4 border-brass bg-rail-forest p-5 shadow-[0_24px_60px_-20px_rgba(20,46,38,0.5)] sm:p-8">
          <div className="mb-5 flex items-center justify-between border-b border-brass/35 pb-3">
            <span className="font-sign text-xs font-semibold uppercase tracking-[0.3em] text-brass-bright">
              Departure Board
            </span>
            <span className="inline-flex items-center gap-1.5 font-sign text-[11px] uppercase tracking-[0.22em] text-cream/85">
              <span className="h-2 w-2 rounded-full bg-[#6BBF59] animate-pulse" />
              On Time
            </span>
          </div>

          <div className="space-y-4">
            <SplitFlapRow
              label="Train"
              value={railwayData.trainName}
              active={boardActive}
              startDelayMs={80}
              highlight
            />
            <SplitFlapRow
              label="Passengers"
              value="AARAV & MEERA"
              active={boardActive}
              startDelayMs={340}
              highlight
            />
            <SplitFlapRow
              label="Destination"
              value="FOREVER"
              active={boardActive}
              startDelayMs={600}
            />
            <SplitFlapRow
              label="Departure"
              value="18 FEB 2027"
              active={boardActive}
              startDelayMs={860}
            />
          </div>
        </div>

        {/* Approaching Heritage Train Visual Strip */}
        <div
          ref={trainRef}
          className="relative mt-5 overflow-hidden rounded-xl border-2 border-rail/30 bg-rail-forest shadow-lg"
        >
          <div className="relative aspect-[16/6] w-full overflow-hidden sm:aspect-[21/6]">
            <img
              src={railwayData.assets.steamTrain}
              alt="Vintage green and rust Indian steam locomotive arriving at the platform"
              className="h-full w-full object-cover object-[center_45%]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-rail-forest/75 via-transparent to-transparent" />
            <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-cream">
              <span className="font-sign text-[11px] uppercase tracking-[0.26em] text-brass-bright">
                Approaching Platform 01
              </span>
              <span className="font-serif text-xs italic text-cream/85">
                {railwayData.dates.destination}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Primary Action Button */}
      <div className="relative z-30 mx-auto flex flex-col items-center pb-2 text-center">
        <button
          type="button"
          onClick={handleBoard}
          disabled={boarding}
          className="cursor-pointer inline-flex items-center gap-3 rounded-full border-2 border-brass bg-rust px-9 py-4 font-sign text-sm font-semibold uppercase tracking-[0.26em] text-cream shadow-[0_14px_30px_-10px_rgba(168,77,56,0.6)] transition duration-300 hover:-translate-y-0.5 hover:bg-rail hover:text-cream focus:outline-none focus-visible:ring-2 focus-visible:ring-rust focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:opacity-70"
        >
          <TrainFront className="h-4 w-4" />
          <span>{boarding ? "Boarding…" : "Board the Love Express"}</span>
        </button>
        <p className="mt-3 font-serif text-xs italic text-rail/80">
          {railwayData.tagline}
        </p>
      </div>
    </div>
  );
}
