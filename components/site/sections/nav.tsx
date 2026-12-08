"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo, WhatsAppIcon } from "@/components/site/ui";
import { nav, openEnquiry, whatsappHref, navHref } from "@/lib/site";

/** `base="/"` on other pages, so section links jump back to the homepage. */
export function Nav({ base = "" }: { base?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto grid h-20 max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-5">
        <a href={base || "#top"} aria-label="Aaiyeji home" className="flex items-center justify-self-start">
          <Logo />
        </a>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-ink-soft md:flex">
          {nav.map((l) => (
            <a key={l.href} href={navHref(l.href, base)} className="relative py-1 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-coral after:transition-transform after:duration-300 after:ease-out hover:text-ink hover:after:scale-x-100 focus-visible:after:scale-x-100">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="col-start-3 flex items-center justify-end gap-2.5">
          <a
            href={whatsappHref("Hi Aaiyeji! I'd like an invitation website.")}
            target="_blank"
            rel="noopener"
            aria-label="Chat with us on WhatsApp"
            className="grid size-10 place-items-center text-[#25d366] transition-transform duration-300 hover:-translate-y-0.5 hover:scale-110"
          >
            <WhatsAppIcon className="size-8" />
          </a>
          <button type="button" onClick={() => openEnquiry()} className="hidden h-10 items-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-coral md:inline-flex">
            Start my invite
          </button>
          <button onClick={() => setOpen(!open)} className="grid size-10 place-items-center md:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="mx-3 rounded-3xl bg-white p-4 shadow-xl md:hidden">
          {nav.map((l) => (
            <a key={l.href} href={navHref(l.href, base)} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 font-display text-lg hover:bg-cream">
              {l.label}
            </a>
          ))}
          <button type="button" onClick={() => (setOpen(false), openEnquiry())} className="mt-2 block w-full rounded-full bg-ink py-3 text-center font-semibold text-white">
            Start my invite
          </button>
        </nav>
      )}
    </header>
  );
}
