import { useEffect, useRef, useState } from "react";
import { Menu, Volume2, VolumeX, X } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import { useReducedMotionSafe } from "../hooks/useReducedMotionSafe";

const LINKS = [
  { label: "Story", href: "#story" },
  { label: "Palace Map", href: "#palace-map" },
  { label: "Celebrations", href: "#celebrations" },
  { label: "Album", href: "#gallery" },
  { label: "Venue", href: "#venue" },
  { label: "RSVP", href: "#rsvp" },
];

export function Extras() {
  const reduced = useReducedMotionSafe();
  const [scrollPct, setScrollPct] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cursor, setCursor] = useState({ x: -100, y: -100, visible: false });
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(docH > 0 ? Math.min(100, (window.scrollY / docH) * 100) : 0);
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (reduced || window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e) => setCursor({ x: e.clientX, y: e.clientY, visible: true });
    const onLeave = () => setCursor((c) => ({ ...c, visible: false }));
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced]);

  const scrollTo = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleAudio = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.volume = 0.45;
      audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  };

  return (
    <>
      {/* Ornamental scroll progress bar */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
      >
        <div
          className="h-full bg-royal-gold transition-[width] duration-150"
          style={{ width: `${scrollPct}%` }}
        />
      </div>

      {/* Delicate golden cursor dot on desktop only */}
      {cursor.visible && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed z-50 hidden h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border border-royal-gold/70 bg-royal-softgold/25 md:block"
          style={{ left: cursor.x, top: cursor.y }}
        />
      )}

      {/* Minimal Navigation */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-royal-gold/25 bg-royal-ivory/90 py-3 backdrop-blur-md"
            : "bg-gradient-to-b from-royal-ivory/75 to-transparent py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-10">
          <a
            href="#hero"
            onClick={(e) => scrollTo(e, "#hero")}
            className="font-script text-2xl text-royal-ink sm:text-3xl"
          >
            {weddingConfig.couple.displayNames}
          </a>

          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={(e) => scrollTo(e, l.href)}
                className="font-label text-[11px] font-medium uppercase tracking-[0.2em] text-royal-ink/85 hover:text-royal-wine"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-royal-gold/45 text-royal-ink md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {mobileOpen && (
          <nav
            aria-label="Mobile"
            className="mx-4 mt-2 border border-royal-gold/40 bg-royal-pearl p-4 shadow-xl md:hidden"
          >
            <ul className="flex flex-col divide-y divide-royal-gold/20">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => scrollTo(e, l.href)}
                    className="flex min-h-[44px] items-center font-label text-xs uppercase tracking-[0.2em] text-royal-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      {/* Optional Music Control (disabled by default) */}
      {weddingConfig.musicUrl && (
        <>
          <audio ref={audioRef} src={weddingConfig.musicUrl} loop preload="none" />
          <button
            type="button"
            onClick={toggleAudio}
            aria-label={playing ? "Mute music" : "Play music"}
            className="fixed bottom-5 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-royal-gold bg-royal-pearl/90 text-royal-ink shadow-md backdrop-blur-sm"
          >
            {playing ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
        </>
      )}
    </>
  );
}
