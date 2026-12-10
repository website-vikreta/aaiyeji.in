import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";
import { useReducedMotionSafe } from "../hooks/useReducedMotionSafe";

function PowderBlueBird({ flip = false }) {
  return (
    <svg
      viewBox="0 0 80 64"
      className={`h-14 w-16 sm:h-16 sm:w-20 ${flip ? "-scale-x-100" : ""}`}
      aria-hidden="true"
    >
      {/* Tail feathers */}
      <path
        d="M12,38 Q4,34 2,26 Q10,29 18,33 Z"
        fill="#A9C3D3"
      />
      {/* Body */}
      <path
        d="M16,35 C22,20 40,16 52,24 C58,28 58,40 46,44 C34,48 20,44 16,35 Z"
        fill="#BFD4E1"
        stroke="#8EAAB9"
        strokeWidth="1"
      />
      {/* Soft wing */}
      <path
        d="M24,33 C30,24 42,25 46,32 C40,38 30,38 24,33 Z"
        fill="#9BB8CA"
      />
      {/* Head & eye */}
      <circle cx="52" cy="23" r="8" fill="#C9DCE7" />
      <circle cx="55" cy="21.5" r="1.3" fill="#4E4A48" />
      {/* Beak */}
      <path d="M59,22 L66,24 L59,26 Z" fill="#C9B5A9" />
      {/* Tiny feet */}
      <path d="M36,44 L36,51 M42,44 L43,51" stroke="#8E817A" strokeWidth="1.2" />
    </svg>
  );
}

export function KnotOfLoveOpening({ onEnter }) {
  const reduced = useReducedMotionSafe();
  const [stage, setStage] = useState("tied"); // tied | untying | revealed

  const handleUnravel = () => {
    if (stage !== "tied") return;
    if (reduced) {
      setStage("revealed");
      return;
    }
    setStage("untying");
    window.setTimeout(() => {
      setStage("revealed");
    }, 1550);
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label="A Knot of Love Invitation"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: "easeInOut" }}
      className="botanical-paper fixed inset-0 z-50 flex min-h-[100dvh] flex-col items-center justify-center overflow-hidden px-5 py-8 text-garden-charcoal"
    >
      {/* Watercolor washes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-garden-powder/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-garden-blush/50 blur-3xl"
      />

      {/* Fine stationery border */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 border border-garden-dusty/45 sm:inset-7"
      />

      {/* Corner botanical lily accents (ivory-bg floralCorners with multiply) */}
      <img
        src={weddingConfig.assets.floralCorners}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)] object-contain opacity-65 mix-blend-multiply sm:inset-7 sm:h-[calc(100%-3.5rem)] sm:w-[calc(100%-3.5rem)]"
      />

      <AnimatePresence mode="wait">
        {stage !== "revealed" ? (
          <motion.div
            key="knot-stage"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex w-full max-w-lg flex-col items-center text-center"
          >
            <p className="font-serif text-xl italic text-garden-charcoal/90 sm:text-2xl">
              {weddingConfig.knotOpening.topLine}
            </p>

            {/* Interactive SVG Ribbon & Birds */}
            <div
              role="button"
              tabIndex={0}
              onClick={handleUnravel}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleUnravel();
                }
              }}
              aria-label={weddingConfig.knotOpening.actionLabel}
              className="relative my-8 flex h-52 w-full max-w-md cursor-pointer items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-garden-olive"
            >
              {/* Blush-pink silk ribbon SVG */}
              <svg
                viewBox="0 0 360 150"
                className="h-full w-full overflow-visible"
                aria-hidden="true"
              >
                {/* Left ribbon strand */}
                <motion.path
                  d="M25,86 C75,86 125,74 166,75"
                  animate={
                    stage === "untying"
                      ? {
                          d: "M10,104 C55,95 95,90 135,92",
                          opacity: 0.65,
                        }
                      : { d: "M25,86 C75,86 125,74 166,75", opacity: 1 }
                  }
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  fill="none"
                  stroke="#E4BAC2"
                  strokeWidth="7"
                  strokeLinecap="round"
                />

                {/* Right ribbon strand */}
                <motion.path
                  d="M335,86 C285,86 235,74 194,75"
                  animate={
                    stage === "untying"
                      ? {
                          d: "M350,104 C305,95 265,90 225,92",
                          opacity: 0.65,
                        }
                      : { d: "M335,86 C285,86 235,74 194,75", opacity: 1 }
                  }
                  transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                  fill="none"
                  stroke="#E4BAC2"
                  strokeWidth="7"
                  strokeLinecap="round"
                />

                {/* Loose silk bow loops that untie & open */}
                <motion.path
                  d="M180,75 C150,42 132,62 168,75 C132,88 150,108 180,75 C210,42 228,62 192,75 C228,88 210,108 180,75 Z"
                  animate={
                    stage === "untying"
                      ? { scaleX: 1.55, scaleY: 0.25, opacity: 0 }
                      : { scaleX: 1, scaleY: 1, opacity: 0.95 }
                  }
                  style={{ transformOrigin: "180px 75px" }}
                  transition={{ duration: 1.0, ease: "easeInOut" }}
                  fill="none"
                  stroke="#D9A8B2"
                  strokeWidth="5"
                />

                {/* Center knot */}
                <motion.circle
                  cx="180"
                  cy="75"
                  r="8"
                  fill="#D9A8B2"
                  animate={
                    stage === "untying"
                      ? { scale: 0.3, opacity: 0 }
                      : { scale: 1, opacity: 1 }
                  }
                  transition={{ duration: 0.7 }}
                />

                {/* Flowering branch revealed underneath */}
                <motion.path
                  d="M95,126 Q180,112 265,126"
                  stroke="#929E87"
                  strokeWidth="2.2"
                  fill="none"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={
                    stage === "untying"
                      ? { pathLength: 1, opacity: 0.9 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  transition={{ duration: 1.1, delay: 0.2 }}
                />
              </svg>

              {/* Left Lovebird */}
              <motion.div
                initial={{ x: -130, y: -6 }}
                animate={
                  stage === "untying"
                    ? { x: -24, y: 18 }
                    : { x: -115, y: -4 }
                }
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute"
              >
                <PowderBlueBird />
              </motion.div>

              {/* Right Lovebird */}
              <motion.div
                initial={{ x: 130, y: -6 }}
                animate={
                  stage === "untying"
                    ? { x: 24, y: 18 }
                    : { x: 115, y: -4 }
                }
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute"
              >
                <PowderBlueBird flip />
              </motion.div>
            </div>

            <p className="font-serif text-xl italic text-garden-charcoal/90 sm:text-2xl">
              {weddingConfig.knotOpening.bottomLine}
            </p>

            <button
              type="button"
              onClick={handleUnravel}
              className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-full border border-garden-dusty bg-garden-ivory/90 px-7 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.22em] text-garden-charcoal shadow-sm transition-colors hover:bg-garden-blush/50"
            >
              {weddingConfig.knotOpening.actionLabel}
            </button>
          </motion.div>
        ) : (
          /* Revealed Arched Invitation */
          <motion.div
            key="revealed-stage"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-md rounded-t-[200px] rounded-b-2xl border border-garden-dusty/60 bg-garden-ivory/95 px-7 pb-10 pt-14 text-center shadow-[0_24px_60px_rgba(98,91,89,0.12)]"
          >
            <img
              src={weddingConfig.assets.floralCorners}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] object-contain opacity-50 mix-blend-multiply"
            />

            <p className="font-serif text-base italic text-garden-charcoal/80">
              {weddingConfig.knotOpening.revealedPrefix}
            </p>

            <h1 className="mt-5 font-headline text-4xl font-normal tracking-tight text-garden-charcoal sm:text-5xl">
              <span className="block">{weddingConfig.couple.bride}</span>
              <span className="my-1 block font-script text-4xl text-garden-olive">
                &amp;
              </span>
              <span className="block">{weddingConfig.couple.groom}</span>
            </h1>

            <div className="mx-auto my-6 h-px w-20 bg-garden-dusty/60" />

            <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-garden-olive">
              {weddingConfig.knotOpening.revealedEvent}
            </p>
            <p className="mt-2 font-serif text-lg text-garden-charcoal">
              {weddingConfig.weddingDateDisplay} · {weddingConfig.locationDisplay}
            </p>

            <button
              type="button"
              onClick={onEnter}
              className="mt-8 inline-flex min-h-[46px] items-center justify-center rounded-full border border-garden-olive bg-garden-sage/40 px-8 py-3 font-sans text-xs font-medium uppercase tracking-[0.22em] text-garden-charcoal transition-colors hover:bg-garden-olive hover:text-garden-ivory"
            >
              {weddingConfig.knotOpening.enterGardenLabel}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
