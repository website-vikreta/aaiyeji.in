import { useState } from "react";
import { motion } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";
import { useReducedMotionSafe } from "../hooks/useReducedMotionSafe";

export function OpeningScreen({ onEnter }) {
  const reduced = useReducedMotionSafe();
  const [exiting, setExiting] = useState(false);

  const handleEnter = () => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => {
      onEnter();
    }, reduced ? 200 : 850);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="The Crimson Affair Opening Frame"
      initial={{ opacity: 1 }}
      animate={{ opacity: exiting ? 0 : 1 }}
      transition={{ duration: reduced ? 0.2 : 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex min-h-[100dvh] items-center justify-center overflow-hidden bg-obsidian text-ivory"
    >
      {/* Gradual photographic reveal using clip-path / scale */}
      <motion.div
        initial={
          reduced
            ? { opacity: 1 }
            : { opacity: 0.15, scale: 1.08, clipPath: "inset(12% 16% 12% 16%)" }
        }
        animate={
          exiting
            ? { opacity: 0, scale: 1.04 }
            : { opacity: 0.55, scale: 1, clipPath: "inset(0% 0% 0% 0%)" }
        }
        transition={{ duration: reduced ? 0.2 : 1.5, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
      >
        <img
          src={weddingConfig.assets.invitationCover}
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/65 to-obsidian/80" />
      </motion.div>

      {/* Discreet Skip */}
      <button
        type="button"
        onClick={onEnter}
        className="absolute right-5 top-5 z-20 min-h-[44px] px-4 font-sans text-[11px] uppercase tracking-[0.26em] text-champagne/75 transition-colors hover:text-gold"
      >
        {weddingConfig.opening.skipLabel}
      </button>

      {/* Editorial Opening Typography */}
      <motion.div
        initial={reduced ? { opacity: 1 } : { opacity: 0, y: 18 }}
        animate={exiting ? { opacity: 0, y: -12 } : { opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0.2 : 1.0, delay: reduced ? 0 : 0.25 }}
        className="relative z-10 mx-auto max-w-2xl px-6 text-center"
      >
        <p className="font-sans text-[11px] uppercase tracking-[0.34em] text-gold">
          {weddingConfig.opening.overline}
        </p>

        <div className="mt-7 font-display leading-[1.02] tracking-tight text-ivory">
          <span
            className="block font-normal"
            style={{ fontSize: "clamp(2.4rem, 6.5vw, 4.5rem)" }}
          >
            {weddingConfig.couple.bride}
          </span>
          <span className="my-2 block font-serif text-2xl italic text-gold sm:text-3xl">
            &amp;
          </span>
          <span
            className="block font-normal"
            style={{ fontSize: "clamp(2.4rem, 6.5vw, 4.5rem)" }}
          >
            {weddingConfig.couple.groom}
          </span>
        </div>

        <p className="mt-6 font-sans text-xs uppercase tracking-[0.28em] text-champagne/85">
          {weddingConfig.weddingDateDisplay}
        </p>

        <button
          type="button"
          onClick={handleEnter}
          className="mt-10 inline-flex min-h-[46px] items-center justify-center border border-gold/60 bg-obsidian/55 px-8 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-champagne backdrop-blur-sm transition-all duration-300 hover:border-gold hover:bg-burgundy/80 hover:text-ivory"
        >
          {weddingConfig.opening.ctaLabel}
        </button>
      </motion.div>
    </motion.div>
  );
}
