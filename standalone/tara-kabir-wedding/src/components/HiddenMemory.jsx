import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { KeyRound } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

export function HiddenMemory() {
  const [unlocked, setUnlocked] = useState(false);

  return (
    <section className="champagne-paper relative overflow-hidden py-20 text-royal-ink md:py-28">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <p className="font-label text-[11px] uppercase tracking-[0.3em] text-royal-gold">
          Secret Keepsake
        </p>
        <h2
          className="mt-2 font-serif font-medium text-royal-ink"
          style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}
        >
          {weddingConfig.hiddenMemory.heading}
        </h2>
        <p className="mt-2 font-sans text-sm text-royal-ink/75 sm:text-base">
          {weddingConfig.hiddenMemory.supporting}
        </p>

        <div className="mx-auto mt-10 max-w-lg border border-royal-gold/50 bg-royal-pearl p-7 shadow-md">
          <button
            type="button"
            onClick={() => setUnlocked((v) => !v)}
            className="mx-auto inline-flex min-h-[48px] items-center gap-3 border border-royal-gold bg-royal-ivory px-7 py-3 font-label text-xs font-semibold uppercase tracking-[0.22em] text-royal-ink transition-colors hover:bg-royal-gold hover:text-royal-pearl"
          >
            <motion.span
              animate={{ rotate: unlocked ? 90 : 0 }}
              transition={{ duration: 0.45, ease: "easeInOut" }}
              className="inline-flex"
            >
              <KeyRound className="h-4 w-4 text-royal-wine" />
            </motion.span>
            <span>
              {unlocked ? "Hide Secret Memory" : weddingConfig.hiddenMemory.buttonLabel}
            </span>
          </button>

          <AnimatePresence>
            {unlocked && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="mt-6 border-t border-royal-gold/25 pt-6">
                  <img
                    src={weddingConfig.hiddenMemory.image}
                    alt="Unlocked couple memory"
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <p className="mt-4 font-serif text-lg italic leading-relaxed text-royal-wine">
                    {weddingConfig.hiddenMemory.caption}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
