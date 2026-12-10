"use client";

import { INVITE_CONFIG, type Lang } from "@/content/invite.config";
import { Reveal } from "@/components/Reveal";
import { SafeImage } from "@/components/SafeImage";

interface ThankYouProps {
  lang: Lang;
}

export function ThankYou({ lang }: ThankYouProps) {
  const copy = INVITE_CONFIG.locales[lang];

  return (
    <footer className="relative w-full overflow-hidden bg-gradient-to-b from-puneri-bg to-puneri-bgDeep px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-16 text-center">
      <Reveal>
        <div className="mx-auto max-w-[260px]">
          <SafeImage
            src={INVITE_CONFIG.images.dholTasha}
            alt={copy.alts.dholTasha}
            width={360}
            height={280}
            sizes="260px"
            loading="lazy"
            className="h-auto w-full object-contain"
          />
        </div>

        <h2 className="gold-shimmer-text mt-6 text-3xl font-bold tracking-wide">
          {copy.thankYou.heading}
        </h2>

        <p className="mx-auto mt-3 max-w-[330px] text-base leading-relaxed text-puneri-ivory">
          {copy.thankYou.welcomeLine}
        </p>

        <p className="mt-6 text-2xl font-bold tracking-wide text-puneri-gold sm:text-3xl">
          {copy.thankYou.familyName}
        </p>

        <div className="mx-auto my-8 h-px w-28 bg-gradient-to-r from-transparent via-puneri-gold/60 to-transparent" />

        <p className="text-sm text-puneri-muted">
          {copy.thankYou.footerPrefix}
          <a
            href={INVITE_CONFIG.brand.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-puneri-gold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puneri-gold"
          >
            {copy.thankYou.footerBrand}
          </a>
        </p>
      </Reveal>
    </footer>
  );
}
