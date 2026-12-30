"use client";

import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Menu, RotateCcw, X } from "lucide-react";
import { premiereData } from "@/data/wedding";

const NAV = [
  { href: "#title-sequence", label: "Poster" },
  { href: "#story", label: "Film Reels" },
  { href: "#events", label: "Chapters" },
  { href: "#venue", label: "Venue" },
  { href: "#rsvp", label: "Pass" },
];

export function PremiereHeader({ visible, onReplay }: { visible: boolean; onReplay: () => void }) {
  const [open, setOpen] = useState(false);
  if (!visible) return null;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-gold/20 bg-cinema/88 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-8">
          <a href="#title-sequence" className="flex items-center gap-3">
            <span className="font-serif text-lg italic text-champagne">
              {premiereData.couple.groom[0]}&amp;{premiereData.couple.bride[0]}
            </span>
            <span className="hidden border-l border-gold/30 pl-3 font-condensed text-[11px] uppercase tracking-[0.26em] text-gold sm:inline">
              {premiereData.studio}
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                className="cinema-link font-condensed text-xs uppercase tracking-[0.24em] text-champagne/80 hover:text-ivory"
              >
                {n.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 px-3.5 py-1 font-condensed text-[10px] uppercase tracking-[0.22em] text-gold transition hover:bg-velvet hover:text-ivory"
            >
              <RotateCcw className="h-3 w-3" />
              <span>Intro</span>
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 text-champagne md:hidden"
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
            className="fixed inset-0 z-[80] flex flex-col bg-burgundy-dark p-7 text-ivory md:hidden"
          >
            <div className="flex items-center justify-between border-b border-gold/25 pb-4">
              <span className="font-condensed text-xs uppercase tracking-[0.28em] text-gold">
                {premiereData.studio}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 text-champagne"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col items-center justify-center gap-6" aria-label="Mobile menu">
              {NAV.map((n) => (
                <a
                  key={n.href}
                  href={n.href}
                  onClick={() => setOpen(false)}
                  className="font-serif text-3xl italic text-champagne transition hover:text-ivory"
                >
                  {n.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onReplay();
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/50 px-6 py-2 font-condensed text-xs uppercase tracking-[0.24em] text-gold"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay Opening</span>
              </button>
            </nav>
            <p className="text-center font-condensed text-[11px] uppercase tracking-[0.28em] text-gold/80">
              {premiereData.dates.weddingDate} · {premiereData.dates.city}
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
