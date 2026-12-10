"use client";

import { motion, useReducedMotion } from "framer-motion";
import { INVITE_CONFIG, type Lang } from "@/content/invite.config";
import { Reveal } from "@/components/Reveal";
import { SafeImage } from "@/components/SafeImage";

interface MessageProps {
  lang: Lang;
}

export function Message({ lang }: MessageProps) {
  const prefersReduced = useReducedMotion();
  const copy = INVITE_CONFIG.locales[lang];

  return (
    <section
      aria-label={copy.message.heading}
      className="relative w-full overflow-hidden bg-gradient-to-b from-puneri-bg via-[#23103d] to-puneri-bg px-6 py-16 text-center"
    >
      {/* Decorative foliage on the side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 top-1/2 w-28 -translate-y-1/2 opacity-40"
      >
        <SafeImage
          src={INVITE_CONFIG.images.foliage}
          alt={copy.alts.foliage}
          width={220}
          height={220}
          sizes="112px"
          loading="lazy"
          className="h-auto w-full object-contain"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 top-1/2 w-28 -translate-y-1/2 opacity-40"
        style={{ transform: "translateY(-50%) scaleX(-1)" }}
      >
        <SafeImage
          src={INVITE_CONFIG.images.foliage}
          alt={copy.alts.foliage}
          width={220}
          height={220}
          sizes="112px"
          loading="lazy"
          className="h-auto w-full object-contain"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[360px]">
        <Reveal>
          <h2 className="gold-shimmer-text text-2xl font-bold sm:text-3xl">
            {copy.message.heading}
          </h2>
        </Reveal>

        <div className="mt-6 space-y-2.5">
          {copy.message.poemLines.map((line, idx) => (
            <motion.p
              key={idx}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
              whileInView={prefersReduced ? { opacity: 1 } : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{
                duration: 0.6,
                ease: "easeOut",
                delay: idx * 0.14,
              }}
              className="text-base italic leading-relaxed text-puneri-ivory"
            >
              {line}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
