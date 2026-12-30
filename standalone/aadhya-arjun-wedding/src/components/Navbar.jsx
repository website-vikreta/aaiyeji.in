import { useEffect, useRef, useState } from "react";
import { Menu, Music, VolumeX, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import Monogram from "./Monogram";

const NAV_LINKS = [
  { label: "Story", href: "#story" },
  { label: "Events", href: "#events" },
  { label: "Venue", href: "#venue" },
  { label: "RSVP", href: "#rsvp" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioCtxRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close().catch(() => {});
    };
  }, []);

  // User-initiated soft ambient forest harp chord (never auto-plays)
  const toggleMusic = () => {
    if (playing) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.suspend().catch(() => {});
      }
      setPlaying(false);
      return;
    }

    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") {
      ctx.resume();
    }

    const notes = [261.63, 329.63, 392.0, 493.88, 523.25];
    let step = 0;

    const playChime = () => {
      if (ctx.state !== "running") return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = notes[step % notes.length];
      step += 1;
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.035, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 2.5);
    };

    playChime();
    intervalRef.current = setInterval(playChime, 2200);
    setPlaying(true);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-5 py-4 sm:px-10">
      <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-gold/25 bg-forestPrimary/55 px-5 py-2.5 backdrop-blur-md">
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-ivory transition-opacity hover:opacity-85"
        >
          <Monogram className="h-8 w-8" stroke="#C6A66B" />
          <span className="hidden font-cormorant text-sm tracking-[0.22em] text-ivory sm:inline">
            AADHYA &amp; ARJUN
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-[0.24em] text-ivory/85 transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleMusic}
            aria-label={playing ? "Mute forest melody" : "Play forest melody"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 bg-forestSecondary/70 text-gold transition-colors hover:bg-gold hover:text-forestPrimary"
          >
            {playing ? <Music className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 text-ivory md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="mx-auto mt-3 max-w-sm rounded-2xl border border-gold/35 bg-forestPrimary/95 p-6 text-center shadow-2xl backdrop-blur-lg md:hidden"
          >
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-2 text-sm font-medium uppercase tracking-[0.26em] text-ivory transition-colors hover:text-gold"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
