"use client";

import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Menu, RotateCcw, TrainFront, X } from "lucide-react";
import { railwayData } from "@/data/railway";

const LINKS = [
  { href: "#journey", label: "Journey" },
  { href: "#window", label: "Our Story" },
  { href: "#stations", label: "Stations" },
  { href: "#compartment", label: "Compartment" },
  { href: "#destination", label: "Jaipur" },
  { href: "#rsvp", label: "Reserve Seat" },
];

export function RailwayHeader({ visible, onReplay }: { visible: boolean; onReplay: () => void }) {
  const [open, setOpen] = useState(false);
  if (!visible) return null;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-brass/35 bg-rail-forest/94 text-cream backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-8">
          <a href="#journey" className="flex items-center gap-2.5">
            <TrainFront className="h-4 w-4 text-brass-bright" />
            <span className="font-sign text-sm font-semibold uppercase tracking-[0.2em] text-cream">
              {railwayData.trainNumber}
            </span>
            <span className="hidden border-l border-brass/35 pl-2.5 font-serif text-xs italic text-aged sm:inline">
              {railwayData.couple.groom} &amp; {railwayData.couple.bride}
            </span>
          </a>

          <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="rail-link font-sign text-xs uppercase tracking-[0.18em] text-aged hover:text-cream"
              >
                {l.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center gap-1.5 rounded-full border border-brass/50 px-3 py-1 font-sign text-[10px] uppercase tracking-[0.2em] text-brass-bright transition hover:bg-brass hover:text-rail-forest"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Board</span>
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brass/45 text-cream lg:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex flex-col bg-rail-forest p-7 text-cream lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-brass/30 pb-4">
              <span className="font-sign text-xs uppercase tracking-[0.24em] text-brass-bright">
                {railwayData.trainNumber} · {railwayData.trainName}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-brass/45 text-cream"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col items-center justify-center gap-5" aria-label="Mobile menu">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-serif text-2xl italic text-cream transition hover:text-brass-bright"
                >
                  {l.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onReplay();
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-brass px-5 py-2 font-sign text-xs uppercase tracking-[0.22em] text-brass-bright"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Departure Board</span>
              </button>
            </nav>
            <p className="text-center font-sign text-xs uppercase tracking-[0.24em] text-aged">
              {railwayData.dates.weddingDate} · {railwayData.dates.destination}
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
