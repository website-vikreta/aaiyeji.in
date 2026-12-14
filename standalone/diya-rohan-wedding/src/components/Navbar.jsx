import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

const LINKS = [
  { label: "Our Story", href: "#story" },
  { label: "Celebrations", href: "#celebrations" },
  { label: "The Date", href: "#the-date" },
  { label: "RSVP", href: "#rsvp" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (e, href) => {
    e.preventDefault();
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-8">
      <div
        className={`mx-auto flex max-w-4xl items-center justify-between rounded-full border px-5 py-2.5 transition-all duration-300 ${
          scrolled
            ? "border-garden-dusty/50 bg-garden-ivory/90 shadow-sm backdrop-blur-md"
            : "border-garden-dusty/30 bg-garden-ivory/70 backdrop-blur-sm"
        }`}
      >
        <a
          href="#hero"
          onClick={(e) => scrollTo(e, "#hero")}
          className="font-script text-2xl text-garden-charcoal"
        >
          {weddingConfig.couple.displayNames}
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => scrollTo(e, l.href)}
              className="font-sans text-[11px] font-medium uppercase tracking-[0.2em] text-garden-charcoal/80 transition-colors hover:text-garden-olive"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center rounded-full text-garden-charcoal md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="mx-auto mt-2 max-w-4xl rounded-2xl border border-garden-dusty/50 bg-garden-ivory/95 p-4 shadow-lg backdrop-blur-md md:hidden"
        >
          <ul className="flex flex-col divide-y divide-garden-dusty/20">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={(e) => scrollTo(e, l.href)}
                  className="flex min-h-[44px] items-center font-sans text-xs uppercase tracking-[0.2em] text-garden-charcoal"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
