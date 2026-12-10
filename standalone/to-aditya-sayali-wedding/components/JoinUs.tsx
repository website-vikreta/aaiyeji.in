"use client";

import { CalendarPlus, MapPin } from "lucide-react";
import { INVITE_CONFIG, type Lang } from "@/content/invite.config";
import { downloadWeddingIcs } from "@/lib/ics";
import { Reveal } from "@/components/Reveal";
import { SafeImage } from "@/components/SafeImage";

interface JoinUsProps {
  lang: Lang;
}

export function JoinUs({ lang }: JoinUsProps) {
  const copy = INVITE_CONFIG.locales[lang];

  return (
    <section
      aria-label={copy.joinUs.heading}
      className="relative w-full overflow-hidden bg-puneri-bg px-6 py-16 text-center"
    >
      <Reveal>
        <h2 className="gold-shimmer-text text-3xl font-bold tracking-wide">
          {copy.joinUs.heading}
        </h2>

        <div className="mt-8 overflow-hidden rounded-3xl border border-puneri-gold/30 bg-puneri-surface/60 p-5 shadow-[0_16px_40px_rgba(0,0,0,0.45)] backdrop-blur-sm">
          <div className="relative mx-auto mb-5 w-full overflow-hidden rounded-2xl">
            <SafeImage
              src={INVITE_CONFIG.images.wadaSkyline}
              alt={copy.alts.wadaSkyline}
              width={440}
              height={260}
              sizes="(max-width: 480px) 92vw, 400px"
              loading="lazy"
              className="h-auto w-full object-contain"
            />
          </div>

          <h3 className="text-xl font-bold text-puneri-ivory">
            {INVITE_CONFIG.venue.name[lang]}
          </h3>
          <p className="mt-1 text-base text-puneri-muted">
            {INVITE_CONFIG.venue.address[lang]}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href={INVITE_CONFIG.venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-puneri-gold bg-puneri-purple px-5 py-2.5 text-sm font-semibold text-puneri-ivory transition-colors hover:bg-puneri-gold hover:text-puneri-bgDeep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puneri-gold"
            >
              <MapPin className="h-4 w-4 text-puneri-marigold" />
              <span>{copy.joinUs.viewLocation}</span>
            </a>

            <button
              type="button"
              onClick={() => downloadWeddingIcs(lang)}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-puneri-gold/70 bg-puneri-bg/80 px-5 py-2.5 text-sm font-semibold text-puneri-gold transition-colors hover:bg-puneri-gold hover:text-puneri-bgDeep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-puneri-gold"
            >
              <CalendarPlus className="h-4 w-4" />
              <span>{copy.joinUs.addToCalendar}</span>
            </button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
