import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

const NAV_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Our World", href: "#little-world" },
  { label: "Celebration", href: "#celebration" },
  { label: "Gallery", href: "#gallery" },
  { label: "Venue", href: "#venue" },
];

export function Navbar({ onOpenRsvp }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLink = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled
          ? "border-b border-kerala-champagne/40 bg-kerala-ivory/90 py-3 text-kerala-ink shadow-sm backdrop-blur-md"
          : "bg-gradient-to-b from-kerala-ink/40 to-transparent py-4 text-kerala-ivory"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-10">
        <a
          href="#hero"
          onClick={(e) => handleLink(e, "#hero")}
          className="font-script text-2xl tracking-wide sm:text-3xl"
        >
          {weddingConfig.couple.bride} &amp; {weddingConfig.couple.groom}
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLink(e, item.href)}
              className="font-sans text-xs font-medium uppercase tracking-[0.18em] transition-opacity hover:opacity-70"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={onOpenRsvp}
            className={`rounded-full border px-4 py-1.5 font-sans text-xs font-medium uppercase tracking-[0.18em] transition-colors ${
              scrolled
                ? "border-kerala-backwater text-kerala-backwater hover:bg-kerala-backwater hover:text-kerala-ivory"
                : "border-kerala-ivory/75 text-kerala-ivory hover:bg-kerala-ivory hover:text-kerala-ink"
            }`}
          >
            RSVP
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-current/30 md:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            aria-label="Mobile"
            className="mx-4 mt-2 rounded-2xl border border-kerala-champagne/60 bg-kerala-ivory/95 p-4 text-kerala-ink shadow-xl backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLink(e, item.href)}
                    className="flex min-h-[44px] items-center rounded-xl px-3 font-sans text-xs font-medium uppercase tracking-[0.18em] hover:bg-kerala-sand/60"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenRsvp();
                  }}
                  className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-full bg-kerala-backwater px-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-kerala-ivory"
                >
                  {weddingConfig.rsvp.buttonLabel}
                </button>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
