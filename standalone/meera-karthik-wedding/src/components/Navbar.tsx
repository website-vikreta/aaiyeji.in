"use client";

import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_ITEMS = [
  { label: "Our Story", href: "#story" },
  { label: "Muhurtham", href: "#ceremonies" },
  { label: "Courtyard", href: "#venue" },
  { label: "Moments", href: "#gallery" },
  { label: "Ashirwad & RSVP", href: "#rsvp" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#7F1D1D]/92 backdrop-blur-md shadow-[0_6px_30px_rgba(44,16,11,0.28)] border-b border-[#FBBF24]/30"
          : "bg-gradient-to-b from-[#2C100B]/70 via-[#2C100B]/30 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-3 text-[#FFF9EE] group"
        >
          <span className="font-devanagari text-sm sm:text-base text-[#FDE047] tracking-wide">
            ॥ शुभ विवाह ॥
          </span>
          <span className="hidden sm:inline-block h-4 w-px bg-[#FBBF24]/45" />
          <span className="font-display font-bold text-lg sm:text-xl tracking-wide group-hover:text-[#FDE047] transition-colors">
            Meera <span className="italic font-normal text-[#FDE047]">&amp;</span> Karthik
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs uppercase tracking-[0.22em] font-semibold text-[#FFF9EE]/90 hover:text-[#FDE047] transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-[#FDE047] hover:after:w-full after:transition-all after:duration-300"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className="md:hidden text-[#FFF9EE] p-2 hover:text-[#FDE047] transition-colors"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[#7F1D1D]/96 backdrop-blur-lg border-t border-[#FBBF24]/25 px-6 py-6 flex flex-col gap-5">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="font-display text-2xl font-bold text-[#FFF9EE] hover:text-[#FDE047] transition-colors"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
