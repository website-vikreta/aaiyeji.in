"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Menu, X } from "lucide-react";
import { weddingConfig } from "@/data/wedding";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "#invitation", label: "Invitation" },
  { href: "#story", label: "Our Story" },
  { href: "#celebrations", label: "Celebrations" },
  { href: "#venue", label: "Venue" },
  { href: "#rsvp", label: "RSVP" },
];

export function Navbar({ visible, onReplayGate }: { visible: boolean; onReplayGate?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-all duration-500",
          scrolled ? "py-2.5" : "py-4"
        )}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6">
          <div
            className={cn(
              "flex w-full items-center justify-between rounded-full border px-4 py-2 transition-all duration-500 sm:px-6",
              scrolled
                ? "border-gold/30 bg-ivory/90 shadow-card backdrop-blur-md"
                : "border-gold/25 bg-ivory/78 backdrop-blur-sm"
            )}
          >
            <a
              href="#invitation"
              className="flex items-center gap-2 font-display text-sm tracking-[0.22em] text-espresso uppercase sm:text-[15px]"
              aria-label="Back to top"
            >
              <span className="font-script text-2xl normal-case tracking-normal text-gold-deep">
                {weddingConfig.couple.bride[0]} &amp; {weddingConfig.couple.groom[0]}
              </span>
              <span className="hidden text-xs text-espresso-muted sm:inline">
                {weddingConfig.dates.city.split(",")[0]}
              </span>
            </a>

            <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="ink-link font-sans text-[11px] font-medium uppercase tracking-[0.22em] text-espresso-muted transition-colors hover:text-espresso"
                >
                  {item.label}
                </a>
              ))}
              {onReplayGate && (
                <button
                  type="button"
                  onClick={onReplayGate}
                  className="rounded-full border border-gold/45 bg-parchment/70 px-3.5 py-1 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-gold-deep transition hover:border-gold hover:bg-gold/10"
                >
                  Gate
                </button>
              )}
            </nav>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 text-espresso transition hover:bg-gold/10 md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-espresso/30 backdrop-blur-sm md:hidden"
            onClick={() => setOpen(false)}
          >
            <m.nav
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="mx-4 mt-20 rounded-2xl border border-gold/35 bg-ivory/98 p-6 shadow-stationery"
              aria-label="Mobile navigation"
            >
              <div className="mb-5 text-center">
                <p className="font-script text-4xl text-gold-deep">
                  {weddingConfig.couple.bride} &amp; {weddingConfig.couple.groom}
                </p>
                <p className="mt-1 font-sans text-[10px] uppercase tracking-[0.28em] text-espresso-soft">
                  {weddingConfig.dates.displayRange}
                </p>
              </div>
              <div className="gold-rule mb-4" />
              <ul className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block rounded-lg px-4 py-3 text-center font-display text-xs uppercase tracking-[0.24em] text-espresso transition hover:bg-parchment"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
              {onReplayGate && (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    onReplayGate();
                  }}
                  className="mt-4 w-full rounded-full border border-gold/45 py-2.5 font-sans text-[10px] uppercase tracking-[0.24em] text-gold-deep transition hover:bg-gold/10"
                >
                  Replay Palace Gate
                </button>
              )}
            </m.nav>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
