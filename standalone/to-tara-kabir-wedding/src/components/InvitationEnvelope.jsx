import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";
import { useReducedMotionSafe } from "../hooks/useReducedMotionSafe";

export function InvitationEnvelope({ onEnter }) {
  const reduced = useReducedMotionSafe();
  const [phase, setPhase] = useState("closed"); // closed | opening | fading

  const handleOpen = () => {
    if (phase !== "closed") return;
    if (reduced) {
      onEnter();
      return;
    }
    setPhase("opening");
    window.setTimeout(() => setPhase("fading"), 1500);
    window.setTimeout(() => onEnter(), 2100);
  };

  const isOpening = phase === "opening" || phase === "fading";

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="The Royal Invitation"
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === "fading" ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="champagne-paper fixed inset-0 z-50 flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-5 py-8 text-royal-ink"
    >
      {/* Subtle handmade royal stationery backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={weddingConfig.assets.royalInvitation}
          alt=""
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-royal-ivory/85 via-royal-pearl/70 to-royal-beige/85" />
      </div>

      {/* Skip Intro */}
      <button
        type="button"
        onClick={onEnter}
        className="absolute right-5 top-5 z-20 min-h-[44px] px-4 font-label text-xs uppercase tracking-[0.22em] text-royal-wine/80 transition-colors hover:text-royal-ink"
      >
        {weddingConfig.opening.skipLabel}
      </button>

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        <p className="font-label text-[11px] uppercase tracking-[0.3em] text-royal-gold">
          {weddingConfig.couple.monogram}
        </p>
        <h1 className="mt-2 font-serif text-3xl font-medium text-royal-ink sm:text-4xl">
          {weddingConfig.opening.title}
        </h1>
        <p className="mt-1.5 font-serif text-base italic text-royal-wine/85">
          {weddingConfig.opening.subtitle}
        </p>

        {/* Tactile 3D Royal Envelope */}
        <div
          style={{ perspective: "1000px" }}
          className="relative mt-7 h-56 w-full max-w-[330px] select-none sm:h-60"
        >
          <div className="absolute inset-x-0 bottom-0 top-8 rounded-lg border border-royal-gold/50 bg-[#EFE6D6] shadow-[0_24px_50px_rgba(68,58,51,0.16)]" />

          {/* Sliding Invitation Card */}
          <motion.div
            initial={{ y: 16, opacity: 0 }}
            animate={isOpening ? { y: -56, opacity: 1 } : { y: 16, opacity: 0 }}
            transition={{ duration: 0.8, delay: isOpening ? 0.35 : 0, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-4 top-10 z-20 rounded border border-royal-gold/60 bg-royal-pearl px-5 py-5 text-center shadow-lg"
          >
            <p className="font-script text-3xl text-royal-wine">
              {weddingConfig.couple.displayNames}
            </p>
            <p className="mt-1.5 font-sans text-[11px] leading-relaxed text-royal-ink/80">
              {weddingConfig.opening.revealedMessage}
            </p>
          </motion.div>

          {/* Front Pocket */}
          <div className="absolute inset-x-0 bottom-0 z-30 h-32 rounded-b-lg border-t border-royal-gold/40 bg-gradient-to-b from-[#F4ECE0] to-royal-beige" />

          {/* Unfolding Flap */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={isOpening ? { rotateX: 180 } : { rotateX: 0 }}
            transition={{ duration: 0.65, ease: [0.4, 0, 0.2, 1] }}
            style={{
              transformOrigin: "top center",
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              zIndex: isOpening ? 10 : 40,
            }}
            className="absolute inset-x-0 top-8 h-28 bg-gradient-to-b from-royal-pearl to-[#E8DEC9]"
          />

          {/* Wax Seal */}
          <AnimatePresence>
            {phase === "closed" && (
              <motion.div
                exit={{ opacity: 0, scale: 1.25 }}
                transition={{ duration: 0.25 }}
                className="royal-seal absolute left-1/2 top-[62%] z-50 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-royal-pearl/70 font-serif text-xs font-semibold tracking-widest text-royal-pearl"
              >
                T&amp;K
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p className="mt-4 font-serif text-sm italic text-royal-ink/75">
          {weddingConfig.opening.enterLine}
        </p>

        <button
          type="button"
          onClick={handleOpen}
          className="mt-5 inline-flex min-h-[46px] items-center justify-center border border-royal-gold bg-royal-pearl px-8 py-3 font-label text-[11px] font-semibold uppercase tracking-[0.26em] text-royal-ink shadow-sm transition-colors hover:bg-royal-gold hover:text-royal-pearl"
        >
          {weddingConfig.opening.ctaLabel}
        </button>
      </div>
    </motion.div>
  );
}
