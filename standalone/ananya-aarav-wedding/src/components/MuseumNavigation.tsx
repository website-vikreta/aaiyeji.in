"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EXHIBITION_CONFIG } from "@/config/exhibitionConfig";

const WINGS = [
  { id: "introduction", label: "Prologue" },
  { id: "exhibits", label: "Exhibits" },
  { id: "collection", label: "Collection" },
  { id: "masterpiece", label: "Masterpiece" },
  { id: "guest-register", label: "Guest Register" },
];

export function MuseumNavigation({ visible }: { visible: boolean }) {
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolledPastHero(window.scrollY > window.innerHeight * 0.65);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const showNav = visible || scrolledPastHero;

  return (
    <AnimatePresence>
      {showNav ? (
        <motion.header
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -24, opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 right-0 left-0 z-40 border-b border-[#B49A70]/25 bg-[#24221F]/88 backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-8">
            <a
              href="#entrance"
              className="flex items-center gap-3 text-[#E9DFC9] transition-opacity hover:opacity-85"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#B49A70]/60 font-display text-[10px] tracking-[0.14em] text-[#B49A70]">
                {EXHIBITION_CONFIG.couple.monogram}
              </span>
              <span className="font-display text-[11px] tracking-[0.22em] text-[#E9DFC9] uppercase sm:text-xs">
                {EXHIBITION_CONFIG.museum.name}
              </span>
            </a>

            <nav aria-label="Exhibition Wings" className="hidden items-center gap-7 md:flex">
              {WINGS.map((wing) => (
                <a
                  key={wing.id}
                  href={`#${wing.id}`}
                  className="font-body text-[11px] font-medium tracking-[0.2em] text-[#E9DFC9]/80 uppercase transition-colors hover:text-[#B49A70]"
                >
                  {wing.label}
                </a>
              ))}
            </nav>

            <a
              href="#guest-register"
              className="rounded-[2px] border border-[#B49A70]/65 px-3.5 py-1.5 font-display text-[10px] tracking-[0.2em] text-[#E9DFC9] uppercase transition-all hover:bg-[#B49A70] hover:text-[#24221F]"
            >
              RSVP
            </a>
          </div>
        </motion.header>
      ) : null}
    </AnimatePresence>
  );
}
