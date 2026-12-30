"use client";

import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { BookOpen, Menu, X } from "lucide-react";
import { journalData } from "@/data/wedding";

const NAV = [
  { href: "#story", label: "Story" },
  { href: "#celebrations", label: "Events" },
  { href: "#details", label: "Details" },
  { href: "#rsvp", label: "Postcard RSVP" },
];

export function EditorialNav({ visible, onOpenCover }: { visible: boolean; onOpenCover: () => void }) {
  const [open, setOpen] = useState(false);

  if (!visible) return null;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/15 bg-cream/92 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-8">
          <a href="#opener" className="flex items-center gap-3">
            <span className="font-serif text-lg font-semibold italic text-terracotta">
              {journalData.couple.bride[0]}&amp;{journalData.couple.groom[0]}
            </span>
            <span className="hidden border-l border-ink/20 pl-3 font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-ink-muted sm:inline">
              {journalData.issue}
            </span>
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="mag-link font-sans text-[11px] font-bold uppercase tracking-[0.18em] text-ink hover:text-cobalt"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={onOpenCover}
              className="inline-flex items-center gap-1.5 rounded-full border border-ink/25 bg-butter/60 px-3.5 py-1 font-sans text-[10px] font-bold uppercase tracking-[0.18em] text-ink transition hover:bg-cobalt hover:text-cream"
            >
              <BookOpen className="h-3 w-3" />
              <span>Cover</span>
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/25 text-ink md:hidden"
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
            className="fixed inset-0 z-[80] flex flex-col bg-cobalt p-7 text-cream md:hidden"
          >
            <div className="flex items-center justify-between border-b border-cream/25 pb-4">
              <span className="font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-butter">
                {journalData.issue}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/40 text-cream"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col items-start justify-center gap-6" aria-label="Mobile menu">
              {NAV.map((item, i) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 font-serif text-4xl font-medium italic text-cream transition hover:text-butter"
                >
                  <span className="font-sans text-xs font-bold not-italic tracking-[0.2em] text-butter">
                    0{i + 1}
                  </span>
                  <span>{item.label}</span>
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  onOpenCover();
                }}
                className="mt-4 rounded-full bg-butter px-6 py-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-ink"
              >
                View Magazine Cover
              </button>
            </nav>
            <p className="font-script text-2xl text-cream/85">{journalData.closing.hashtag}</p>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
