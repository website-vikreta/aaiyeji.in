import { useState } from "react";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Celebrations", href: "#celebrations" },
  { label: "Venue", href: "#venue" },
  { label: "Gallery", href: "#gallery" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-8">
      <div className="mx-auto flex max-w-5xl items-center justify-between rounded-full border border-peshwa-gold/25 bg-peshwa-forest/80 px-5 py-2.5 text-peshwa-parchment shadow-[0_8px_30px_rgba(0,0,0,0.28)] backdrop-blur-md">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, "#home")}
          className="font-serif text-lg tracking-wide text-peshwa-gold sm:text-xl"
        >
          {weddingConfig.couple.bride} &amp; {weddingConfig.couple.groom}
        </a>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleLinkClick(e, item.href)}
              className="font-sans text-xs font-medium uppercase tracking-[0.18em] text-peshwa-parchment/85 transition-colors hover:text-peshwa-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-peshwa-gold/30 text-peshwa-gold md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile"
            className="mx-auto mt-2 max-w-5xl rounded-2xl border border-peshwa-gold/30 bg-peshwa-plum/95 p-4 shadow-2xl backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="flex min-h-[44px] items-center rounded-xl px-4 font-sans text-sm font-medium tracking-wider text-peshwa-parchment hover:bg-peshwa-forest/60 hover:text-peshwa-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
