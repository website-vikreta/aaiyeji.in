import { useEffect, useState, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { OpeningScene3D } from "@/components/three/OpeningScene3D";
import { DoliOpeningStage } from "@/components/opening/DoliOpeningStage";
import { CornerFiligreeSvg, IndianToranSvg } from "@/components/decorations/EditorialArt";

interface OpeningSectionProps {
  isOpen: boolean;
  onRevealComplete: () => void;
}

/**
 * Section 1 — Signature Opening Experience.
 * Bright marigold-and-peach stationery framed by a festive toran, drifting 3D rose petals,
 * animated dancing baraatis, and a royal bridal Doli whose silk curtains part on click.
 */
export function OpeningSection({ isOpen, onRevealComplete }: OpeningSectionProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [parted, setParted] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!isOpen || !parted) return;
    const timer = setTimeout(
      () => {
        onRevealComplete();
      },
      prefersReducedMotion ? 250 : 1050
    );
    return () => clearTimeout(timer);
  }, [isOpen, parted, onRevealComplete, prefersReducedMotion]);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setPointer({ x: nx, y: ny });
  };

  const triggerReveal = () => {
    if (!parted) {
      setParted(true);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.section
          key="opening-experience"
          role="dialog"
          aria-modal="true"
          aria-label="Opening Wedding Invitation"
          onPointerMove={handlePointerMove}
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: prefersReducedMotion ? 0 : -24,
            transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto overflow-x-hidden bg-[#F5C85B] text-[#4E1E22] stationery-grain"
        >
          {/* Warm cream stationery inset borders */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-3 sm:inset-5 border border-[#4E1E22]/35 bg-[#F8E8CE]/65"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-4 sm:inset-6 border border-[#C8553D]/30"
          >
            <CornerFiligreeSvg className="absolute top-1.5 left-1.5 w-8 h-8 sm:w-11 sm:h-11 opacity-75" />
            <CornerFiligreeSvg className="absolute top-1.5 right-1.5 w-8 h-8 sm:w-11 sm:h-11 rotate-90 opacity-75" />
            <CornerFiligreeSvg className="absolute bottom-1.5 left-1.5 w-8 h-8 sm:w-11 sm:h-11 -rotate-90 opacity-75" />
            <CornerFiligreeSvg className="absolute bottom-1.5 right-1.5 w-8 h-8 sm:w-11 sm:h-11 rotate-180 opacity-75" />
          </div>

          {/* Subtle Three.js floating rose & marigold petals */}
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-[5] opacity-85"
          >
            <OpeningScene3D
              parted={parted}
              pointer={pointer}
              reducedMotion={prefersReducedMotion}
            />
          </div>

          {/* Top festive marigold & mango-leaf toran */}
          <div className="relative z-10 w-full">
            <IndianToranSvg className="w-full h-11 sm:h-14" />
          </div>

          {/* Clean Top Bar: Ganesh Invocation + Skip */}
          <div className="relative z-20 mx-auto -mt-2 flex w-full max-w-6xl items-center justify-between px-6 sm:px-10">
            <span className="hidden sm:block w-16" aria-hidden="true" />
            <p
              className="text-sm sm:text-base font-medium text-[#B83B28]"
              style={{ fontFamily: "var(--font-devanagari)" }}
            >
              {WEDDING_CONFIG.blessing.ganeshInvocation}
            </p>
            <button
              type="button"
              onClick={onRevealComplete}
              className="rounded-full border border-[#4E1E22]/45 bg-[#F8E8CE] px-4 py-1 text-xs font-bold uppercase tracking-[0.14em] text-[#4E1E22] transition-colors hover:bg-[#F4A7A9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4E1E22]"
            >
              {WEDDING_CONFIG.opening.skipLabel}
            </button>
          </div>

          {/* Center Animated Doli & Dancing Baraatis + Names & CTA */}
          <div className="relative z-10 mx-auto my-auto flex w-full max-w-4xl flex-col items-center px-5 py-2 text-center">
            <DoliOpeningStage
              parted={parted}
              pointer={pointer}
              reducedMotion={prefersReducedMotion}
              onPartCurtains={triggerReveal}
            />

            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative z-10 -mt-1 font-serif text-5xl sm:text-7xl font-semibold leading-[0.96] tracking-tight text-[#4E1E22]"
            >
              {WEDDING_CONFIG.couple.groom}
              <span className="mx-3 sm:mx-4 italic font-normal text-[#E96B4B]">&amp;</span>
              {WEDDING_CONFIG.couple.bride}
            </motion.h1>

            <p className="relative z-10 mt-2 max-w-lg text-sm sm:text-base text-[#4E1E22]/85">
              {WEDDING_CONFIG.opening.invitationLine}
            </p>

            <p className="relative z-10 mt-2.5 inline-flex items-center gap-2 rounded-full border border-[#4E1E22]/35 bg-[#F8E8CE] px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em]">
              {WEDDING_CONFIG.date.display} · {WEDDING_CONFIG.date.location}
            </p>

            <motion.button
              type="button"
              onClick={triggerReveal}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { y: 1 }}
              className="group relative z-10 mt-4 inline-flex items-center gap-3 rounded-full border border-[#4E1E22]/60 bg-[#E96B4B] px-8 py-3 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#F8E8CE] stationery-pill transition-colors hover:bg-[#4E1E22] hover:text-[#F8E8CE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4E1E22]"
            >
              <span>{parted ? "Opening Invitation..." : WEDDING_CONFIG.opening.ctaLabel}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.button>
          </div>

          <div className="relative z-10 pb-6 sm:pb-7 text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-[#754045]">
            {WEDDING_CONFIG.couple.displayNames} · {WEDDING_CONFIG.date.location}
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
}
