import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";
import { useReducedMotionSafe } from "../hooks/useReducedMotionSafe";

export function InvitationGate({ onEnter }) {
  const reduced = useReducedMotionSafe();
  const [opening, setOpening] = useState(false);

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => {
      onEnter();
    }, reduced ? 250 : 950);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Opening Wedding Invitation"
      initial={{ opacity: 1 }}
      animate={{ opacity: opening ? 0 : 1 }}
      transition={{ duration: reduced ? 0.25 : 0.75, delay: opening && !reduced ? 0.35 : 0 }}
      className="fixed inset-0 z-50 flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-peshwa-plum via-peshwa-forest to-[#091c17] px-5 py-8 text-peshwa-parchment"
    >
      {/* Discreet Skip Intro */}
      <button
        type="button"
        onClick={onEnter}
        className="absolute right-5 top-5 z-20 min-h-[44px] rounded-full border border-peshwa-gold/30 px-4 py-2 font-sans text-xs uppercase tracking-[0.2em] text-peshwa-parchment/80 transition-colors hover:border-peshwa-gold hover:text-peshwa-gold"
      >
        {weddingConfig.opening.skipLabel}
      </button>

      {/* Sanskrit / Marathi blessing */}
      <p className="mb-2 text-center font-devanagari text-sm tracking-wide text-peshwa-gold sm:text-base">
        {weddingConfig.opening.sanskritLine}
      </p>
      <h1 className="mb-6 text-center font-serif text-3xl font-medium tracking-wide text-peshwa-parchment sm:text-4xl">
        {weddingConfig.couple.displayNames}
      </h1>

      {/* Floating Envelope + Interactive Wax Seal */}
      <motion.div
        animate={
          opening
            ? { scale: 1.08, y: -16, opacity: 0 }
            : reduced
              ? {}
              : { y: [0, -8, 0] }
        }
        transition={
          opening
            ? { duration: 0.7, ease: "easeInOut" }
            : { duration: 4.5, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative w-full max-w-md cursor-pointer"
        onClick={handleOpen}
      >
        <img
          src={weddingConfig.assets.invitationEnvelope}
          alt="Handcrafted royal Maharashtrian wedding invitation envelope"
          className="h-auto w-full select-none object-contain drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
        />

        {/* Interactive CSS Wax Seal */}
        <AnimatePresence>
          {!opening && (
            <motion.button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpen();
              }}
              aria-label="Break wax seal and open invitation"
              whileHover={reduced ? undefined : { scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              className="wax-seal absolute left-1/2 top-[59%] flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-peshwa-gold/70 text-peshwa-gold sm:h-20 sm:w-20"
            >
              <span className="font-serif text-xs uppercase tracking-[0.18em]">
                Open
              </span>
            </motion.button>
          )}
        </AnimatePresence>
      </motion.div>

      <p className="mt-6 text-center font-sans text-xs uppercase tracking-[0.22em] text-peshwa-parchment/75">
        {weddingConfig.opening.subtitle}
      </p>
    </motion.div>
  );
}
