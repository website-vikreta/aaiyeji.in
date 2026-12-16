"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { UTSAV_DATA } from "@/data/utsavData";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Story", href: "#story" },
  { label: "Events", href: "#celebrations" },
  { label: "Palace", href: "#venue" },
  { label: "Gallery", href: "#gallery" },
  { label: "RSVP", href: "#rsvp" },
];

export function VibrantNav() {
  const [open, setOpen] = useState(false);

  const handleClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-8">
      <div className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-[#EE9B00]/45 bg-[#FFF7EB]/90 px-5 py-2.5 text-[#1B2347] shadow-[0_10px_32px_rgba(6,66,69,0.22)] backdrop-blur-md">
        <a
          href="#home"
          onClick={(e) => handleClick(e, "#home")}
          className="font-display text-lg font-semibold tracking-wide text-[#C2185B] sm:text-xl"
        >
          {UTSAV_DATA.couple.bride} &amp; {UTSAV_DATA.couple.groom}
        </a>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleClick(e, link.href)}
              className="font-sans-body text-xs font-semibold uppercase tracking-[0.18em] text-[#064245] transition-colors hover:text-[#E04826]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((p) => !p)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E04826]/35 text-[#E04826] md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="mx-auto mt-2 max-w-5xl rounded-2xl border border-[#EE9B00]/40 bg-[#FFF7EB]/95 p-4 shadow-2xl backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className="font-sans-body flex min-h-[44px] items-center rounded-xl px-4 text-sm font-semibold tracking-wider text-[#064245] hover:bg-[#EE9B00]/15 hover:text-[#E04826]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
