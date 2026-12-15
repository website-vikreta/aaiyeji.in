import { motion } from "framer-motion";
import { weddingConfig } from "../data/weddingConfig";
import { useReducedMotionSafe } from "../hooks/useReducedMotionSafe";

export function GardenFinale() {
  const reduced = useReducedMotionSafe();

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-garden-ivory via-garden-blush/30 to-garden-sage/35 py-24 text-center text-garden-charcoal md:py-32">
      {/* Gently drifting petals */}
      {!reduced && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          {[18, 42, 68, 84].map((left, idx) => (
            <motion.span
              key={idx}
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 420, opacity: [0, 0.7, 0], x: [0, 14, -10] }}
              transition={{
                duration: 9 + idx * 1.5,
                delay: idx * 1.3,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{ left: `${left}%` }}
              className="absolute top-0 h-3 w-2 rounded-full bg-garden-blush"
            />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-2xl px-6">
        <img
          src={weddingConfig.assets.floralCorners}
          alt="Illustrated botanical lily corners"
          loading="lazy"
          className="mx-auto h-36 w-auto opacity-75 mix-blend-multiply"
        />

        {/* Two lovebirds perched together */}
        <img
          src={weddingConfig.assets.lovebirdsIllustration}
          alt="Two lovebirds perched together"
          loading="lazy"
          className="mx-auto -mt-4 h-24 w-auto opacity-90 mix-blend-multiply"
        />

        <p className="mt-4 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-garden-olive">
          Until We Bloom Again
        </p>

        <h2
          className="mt-3 font-script text-garden-charcoal"
          style={{ fontSize: "clamp(2.8rem, 7vw, 4.6rem)" }}
        >
          {weddingConfig.couple.displayNames}
        </h2>

        <p className="mt-1 font-serif text-lg italic text-garden-olive">
          {weddingConfig.weddingDateDisplay} · {weddingConfig.locationDisplay}
        </p>

        <p className="mx-auto mt-5 max-w-md font-sans text-sm leading-relaxed text-garden-charcoal/80">
          {weddingConfig.footer.thankYou}
        </p>

        <div className="mx-auto my-8 h-px w-20 bg-garden-dusty/50" />

        <p className="font-serif text-base italic text-garden-charcoal/85">
          {weddingConfig.footer.familyLine}
        </p>
        <p className="mt-1 font-sans text-xs tracking-widest text-garden-olive">
          {weddingConfig.social.hashtag}
        </p>
      </div>
    </footer>
  );
}
