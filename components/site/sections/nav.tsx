"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HomeLink } from "@/components/site/home-link";
import { Menu, X } from "lucide-react";
import { Logo, WhatsAppIcon } from "@/components/site/ui";
import { nav, openEnquiry, whatsappHref, navHref } from "@/lib/site";

/** `base="/"` on other pages, so section links jump back to the homepage. */
export function Nav({ base = "" }: { base?: string }) {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);

  // Like websitevikreta: hide while scrolling down, slide back in on the slightest scroll up.
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      const y = Math.max(scrollY, 0);
      setSolid(y > 24);
      if (Math.abs(y - last) < 4) return; // ignore trackpad jitter
      setHidden(y > 240 && y > last);
      last = y;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // Same scroll lock the enquiry dialog uses, so the page does not move behind the open menu.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  const show = open || !hidden;
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[translate,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${show ? "translate-y-0" : "-translate-y-full"} ${
        open ? "border-line bg-white" : solid ? "border-line bg-white/85 shadow-[0_18px_40px_-28px_rgb(59_26_40/0.45)] backdrop-blur-xl" : "border-transparent"
      }`}
    >
      {/* Scrolled: full-width frosted white bar, shorter, with the brand's soft plum shadow. */}
      <div className={`mx-auto grid max-w-6xl grid-cols-[1fr_auto_1fr] items-center px-5 transition-[height] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${solid || open ? "h-16" : "h-20"}`}>
        <HomeLink className="flex items-center justify-self-start">
          <Logo nav />
        </HomeLink>
        <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-medium text-ink-soft lg:flex">
          {nav.filter((l) => l.href !== "/contact").map((l) => (
            <Link key={l.href} href={navHref(l.href, base)} className="relative py-1 transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:scale-x-0 after:rounded-full after:bg-coral after:transition-transform after:duration-300 after:ease-out hover:text-ink hover:after:scale-x-100 focus-visible:after:scale-x-100">
              {l.label}
            </Link>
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
          <button type="button" onClick={() => openEnquiry()} className="hidden h-10 items-center rounded-full bg-ink px-5 text-sm font-semibold text-white transition-colors hover:bg-coral lg:inline-flex">
            Start my invite
          </button>
          <button onClick={() => setOpen(!open)} className="grid size-10 place-items-center lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {open && (
        // Full-height sheet under the bar (absolute, not fixed: the header's backdrop-blur is its containing block).
        <nav aria-label="Mobile" data-lenis-prevent className="absolute inset-x-0 top-full flex h-[calc(100dvh-4rem)] flex-col overflow-y-auto bg-white px-5 pb-6 pt-2 lg:hidden">
          {nav.map((l) => (
            <Link key={l.href} href={navHref(l.href, base)} onClick={() => setOpen(false)} className="border-b border-line/70 px-1 py-4 font-display text-2xl text-ink">
              {l.label}
            </Link>
          ))}
          <button type="button" onClick={() => (setOpen(false), openEnquiry())} className="mt-auto block w-full rounded-full bg-ink py-4 text-center font-semibold text-white">
            Start my invite
          </button>
        </nav>
      )}
    </header>
  );
}
