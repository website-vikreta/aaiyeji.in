"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Menu, RotateCcw, X } from "lucide-react";
import { weddingData } from "@/data/wedding";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "#invitation", label: "Invitation" },
  { href: "#story", label: "Our Story" },
  { href: "#celebrations", label: "Celebrations" },
  { href: "#venue", label: "Venue" },
  { href: "#rsvp", label: "RSVP" },
];

export function CinemaHeader({ onReplay }: { onReplay?: () => void }) {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.65);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-700",
          visible
            ? "translate-y-0 border-b border-champagne/20 bg-navy-deep/82 opacity-100 backdrop-blur-md"
            : "-translate-y-full opacity-0 pointer-events-none"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a
            href="#palace-hero"
            className="font-display text-sm tracking-[0.3em] text-champagne uppercase"
          >
            {weddingData.couple.bride[0]} · {weddingData.couple.groom[0]}
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="cinema-link font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-ivory-muted transition hover:text-ivory"
              >
                {link.label}
              </a>
            ))}
            {onReplay && (
              <button
                type="button"
                onClick={onReplay}
                className="inline-flex items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.24em] text-champagne/85 transition hover:text-champagne-bright"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reveal</span>
              </button>
            )}
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-champagne/35 text-champagne md:hidden"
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
            className="fixed inset-0 z-[80] flex flex-col bg-navy-deep/97 px-8 py-10 backdrop-blur-lg md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-sm tracking-[0.32em] text-champagne">
                {weddingData.couple.bride[0]} · {weddingData.couple.groom[0]}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-champagne/35 text-champagne"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="champagne-rule my-8" />
            <nav className="flex flex-1 flex-col items-center justify-center gap-7" aria-label="Mobile menu">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-display text-xl uppercase tracking-[0.28em] text-ivory transition hover:text-champagne"
                >
                  {link.label}
                </a>
              ))}
              {onReplay && (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onReplay();
                  }}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-champagne/40 px-6 py-2.5 font-sans text-[10px] uppercase tracking-[0.26em] text-champagne"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Replay Opening</span>
                </button>
              )}
            </nav>
            <p className="text-center font-sans text-[10px] uppercase tracking-[0.3em] text-ivory-dim">
              {weddingData.dates.city} · {weddingData.dates.range}
            </p>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
