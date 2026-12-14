"use client";

import { INVITE_CONFIG, type Lang } from "@/content/invite.config";
import { Reveal } from "@/components/Reveal";
import { SafeImage } from "@/components/SafeImage";

interface BlessingProps {
  lang: Lang;
}

export function Blessing({ lang }: BlessingProps) {
  const copy = INVITE_CONFIG.locales[lang];

  return (
    <section
      aria-label={copy.blessing.heading}
      className="relative w-full overflow-hidden bg-gradient-to-b from-puneri-bg via-[#210f3a] to-puneri-bg px-6 py-16 text-center"
    >
      <Reveal>
        <div className="mx-auto max-w-[380px] rounded-3xl border border-puneri-gold/30 bg-puneri-surface/60 px-6 py-8 shadow-[0_14px_40px_rgba(0,0,0,0.45)] backdrop-blur-sm">
          <h2 className="gold-shimmer-text text-2xl font-bold leading-snug sm:text-3xl">
            {copy.blessing.heading}
          </h2>

          <div className="relative mx-auto my-6 flex w-full max-w-[220px] justify-center">
            <div
              aria-hidden="true"
              className="candle-glow pointer-events-none absolute inset-0 scale-110 rounded-full"
            />
            <SafeImage
              src={INVITE_CONFIG.images.vitthalRukmini}
              alt={copy.alts.vitthalRukmini}
              width={320}
              height={320}
              sizes="220px"
              loading="lazy"
              className="relative h-auto w-full object-contain"
            />
          </div>

          <p className="text-base leading-relaxed text-puneri-ivory">
            {copy.blessing.subline}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
