"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { WEDDING_DATA } from "@/data/weddingData";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Celebrations", href: "#celebrations" },
  { label: "Venue", href: "#venue" },
  { label: "Gallery", href: "#gallery" },
  { label: "RSVP", href: "#rsvp" },
];

export function FloatingNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-8">
      <div className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-[#C5A36A]/25 bg-[#102D25]/80 px-5 py-2.5 text-[#F1E8D9] shadow-[0_8px_30px_rgba(0,0,0,0.3)] backdrop-blur-md">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="font-serif-display text-lg tracking-wide text-[#C5A36A] sm:text-xl"
        >
          {WEDDING_DATA.couple.bride} &amp; {WEDDING_DATA.couple.groom}
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="font-sans-editorial text-xs font-medium uppercase tracking-[0.18em] text-[#F1E8D9]/85 transition-colors hover:text-[#C5A36A]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C5A36A]/35 text-[#C5A36A] md:hidden"
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile"
          className="mx-auto mt-2 max-w-5xl rounded-2xl border border-[#C5A36A]/30 bg-[#24162D]/95 p-4 shadow-2xl backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="font-sans-editorial flex min-h-[44px] items-center rounded-xl px-4 text-sm font-medium tracking-wider text-[#F1E8D9] transition-colors hover:bg-[#102D25]/60 hover:text-[#C5A36A]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
