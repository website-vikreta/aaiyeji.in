import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";
import Monogram from "../components/Monogram";

export default function EnvelopeScene({ onContinue }) {
  const [opened, setOpened] = useState(false);

  return (
    <div className="relative mx-auto flex w-full max-w-2xl flex-col items-center">
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="closed-envelope"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -24, rotateX: 16 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="perspective-1200 flex w-full flex-col items-center"
          >
            <motion.button
              type="button"
              onClick={() => setOpened(true)}
              whileHover={{ scale: 1.025, rotateX: 3, rotateY: -3 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              aria-label="Open wedding invitation envelope"
              className="animate-gentle-float group relative w-full max-w-lg cursor-pointer overflow-hidden rounded-2xl border border-gold/55 shadow-[0_28px_70px_rgba(16,41,31,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <img
                src="/to-aadhya-arjun-wedding/images/invitation/envelope.webp"
                alt="Handmade ivory wedding invitation envelope with antique gold wax seal and blush ribbon"
                className="h-auto w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forestPrimary/55 via-transparent to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-65" />

              <div className="pointer-events-none absolute inset-x-0 bottom-5 flex justify-center">
                <span className="inline-block rounded-full border border-gold/65 bg-cream/95 px-5 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-forestPrimary shadow-md transition-transform duration-300 group-hover:scale-105">
                  {weddingConfig.invitation.tapHint}
                </span>
              </div>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="opened-card"
            initial={{ opacity: 0, y: 56, rotateX: 20, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="perspective-1200 relative w-full max-w-lg"
          >
            <div className="relative flex min-h-[540px] flex-col items-center justify-center overflow-hidden px-10 py-14 text-center text-earthy drop-shadow-[0_28px_65px_rgba(16,41,31,0.22)] sm:min-h-[620px] sm:px-14 sm:py-16">
              {/* Actual supplied deckled-edge botanical invitation card */}
              <img
                src="/to-aadhya-arjun-wedding/images/invitation/invitation-card.webp"
                alt="Handcrafted floral wedding invitation card"
                className="pointer-events-none absolute inset-0 h-full w-full object-fill"
              />

              <div className="relative z-10 flex flex-col items-center">
                <Monogram className="h-14 w-14" stroke="#C6A66B" />

                <p className="mt-4 font-cormorant text-lg italic text-earthy/90 sm:text-xl">
                  {weddingConfig.invitation.openingLine}
                </p>

                <h3 className="mt-3 font-cormorant text-3xl font-semibold tracking-wide text-forestPrimary sm:text-4xl">
                  {weddingConfig.couple.brideFull}
                  <span className="mx-2.5 block font-allura text-3xl text-gold sm:inline">
                    &amp;
                  </span>
                  {weddingConfig.couple.groomFull}
                </h3>

                <p className="mx-auto mt-3 max-w-xs text-xs leading-relaxed text-earthy/85 sm:text-sm">
                  {weddingConfig.invitation.requestLine}
                </p>

                <div className="my-5 h-px w-20 bg-gold/65" />

                <p className="font-playfair text-base font-medium text-forestPrimary sm:text-lg">
                  {weddingConfig.wedding.dateDisplay} &middot;{" "}
                  {weddingConfig.wedding.timeDisplay}
                </p>
                <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-earthy/80">
                  {weddingConfig.venue.name}, {weddingConfig.venue.city}
                </p>

                <button
                  type="button"
                  onClick={onContinue}
                  className="mt-7 inline-flex items-center gap-2 rounded-full border border-forestPrimary/80 bg-forestPrimary px-6 py-2.5 text-[11px] font-medium uppercase tracking-[0.22em] text-cream transition-all duration-300 hover:bg-forestSecondary"
                >
                  <span>{weddingConfig.invitation.continueLabel}</span>
                  <ArrowDown className="h-3.5 w-3.5 text-gold" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
