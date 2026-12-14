import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";
import { useReducedMotionSafe } from "../hooks/useReducedMotionSafe";

export function LoveLetterGate({ onEnter }) {
  const reduced = useReducedMotionSafe();
  const [phase, setPhase] = useState("closed"); // "closed" | "opening" | "fading"

  const handleOpen = () => {
    if (phase !== "closed") return;
    if (reduced) {
      onEnter();
      return;
    }
    setPhase("opening");
    window.setTimeout(() => setPhase("fading"), 1250);
    window.setTimeout(() => onEnter(), 1850);
  };

  const isOpening = phase === "opening" || phase === "fading";

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Love Letter Invitation"
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === "fading" ? 0 : 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="kasavu-paper fixed inset-0 z-50 flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-5 py-8 text-kerala-ink"
    >
      {/* Subtle flatlay background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={weddingConfig.assets.invitationFlatlay}
          alt=""
          className="h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-kerala-ivory/85 via-kerala-ivory/70 to-kerala-sand/90" />
      </div>

      {/* Skip button */}
      <button
        type="button"
        onClick={onEnter}
        className="absolute right-5 top-5 z-20 min-h-[44px] px-4 font-sans text-xs uppercase tracking-[0.22em] text-kerala-backwater/80 transition-colors hover:text-kerala-ink"
      >
        Skip
      </button>

      <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        <p className="font-serif text-lg italic text-kerala-backwater sm:text-xl">
          “{weddingConfig.opening.quote}”
        </p>

        {/* Interactive Ivory Envelope with 3D perspective */}
        <div
          onClick={handleOpen}
          style={{ perspective: "1000px" }}
          className="relative mt-10 h-56 w-full max-w-[330px] cursor-pointer select-none sm:h-60"
        >
          {/* Envelope Backplate */}
          <div className="absolute inset-x-0 bottom-0 top-8 rounded-xl border border-kerala-champagne/80 bg-[#EDE4D4] shadow-[0_22px_50px_rgba(82,108,98,0.18)]" />

          {/* Emerging Letter (slides up cleanly in front of open flap) */}
          <motion.div
            initial={{ y: 18, opacity: 0 }}
            animate={
              isOpening
                ? { y: -52, opacity: 1 }
                : { y: 18, opacity: 0 }
            }
            transition={{
              duration: 0.75,
              delay: isOpening ? 0.32 : 0,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="absolute inset-x-4 top-10 z-20 rounded-lg border border-kerala-champagne bg-[#FFFDF9] px-5 py-5 text-center shadow-lg"
          >
            <p className="font-script text-3xl text-kerala-backwater">
              {weddingConfig.couple.displayNames}
            </p>
            <p className="mt-1 font-serif text-xs italic text-kerala-ink/80">
              {weddingConfig.opening.letterGreeting}
            </p>
            <p className="mt-1.5 font-sans text-[11px] leading-relaxed text-kerala-backwater">
              {weddingConfig.opening.letterBody}
            </p>
          </motion.div>

          {/* Envelope Front Pocket (covers lower portion of letter) */}
          <div className="absolute inset-x-0 bottom-0 z-30 h-32 rounded-b-xl border-t border-kerala-champagne/70 bg-gradient-to-b from-[#F5EFE4] to-kerala-sand">
            <img
              src={weddingConfig.assets.jasmineDetails}
              alt=""
              className="pointer-events-none absolute bottom-2.5 left-3 h-12 w-12 rounded-full object-cover opacity-55 mix-blend-multiply"
            />
          </div>

          {/* Triangular Envelope Flap */}
          <motion.div
            initial={{ rotateX: 0 }}
            animate={isOpening ? { rotateX: 180 } : { rotateX: 0 }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            style={{
              transformOrigin: "top center",
              clipPath: "polygon(0 0, 100% 0, 50% 100%)",
              zIndex: isOpening ? 10 : 40,
            }}
            className="absolute inset-x-0 top-8 h-28 bg-gradient-to-b from-[#F8F4EC] to-[#EAE0CF] drop-shadow-sm"
          />

          {/* Kerala Wax Seal */}
          <AnimatePresence>
            {phase === "closed" && (
              <motion.button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpen();
                }}
                aria-label="Open wedding letter"
                whileHover={{ scale: 1.07 }}
                whileTap={{ scale: 0.94 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.25 }}
                className="kerala-wax-seal absolute left-1/2 top-[62%] z-50 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-kerala-ivory/65 font-script text-xl text-kerala-ivory"
              >
                M&amp;S
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <p className="mt-8 font-sans text-xs uppercase tracking-[0.24em] text-kerala-backwater/85">
          {isOpening
            ? weddingConfig.opening.enterButton
            : weddingConfig.opening.prompt}
        </p>
      </div>
    </motion.div>
  );
}
