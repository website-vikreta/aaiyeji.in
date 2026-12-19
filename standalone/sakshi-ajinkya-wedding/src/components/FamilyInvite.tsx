import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_DATA, type Language } from '../data/weddingData';
import { editorialReveal } from '../lib/motion';
import { StationeryEdgeOrnament } from './StationeryEdgeOrnament';

interface FamilyInviteProps {
  lang: Language;
}

export function FamilyInvite({ lang }: FamilyInviteProps) {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section className="relative px-4 pt-14 pb-10 text-center sm:px-5">
      <StationeryEdgeOrnament variant="family" />
      {/* Delicate Blooming Lotus tucked quietly near lower outer corner */}
      <img
        src={WEDDING_DATA.illustrations.bloomingLotus}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none absolute right-2 bottom-1 z-0 h-11 w-16 object-contain opacity-85"
      />
      <div className="relative z-10 mx-auto flex max-w-[396px] flex-col items-center">
        {/* Level 1: Small Tracked Uppercase Label in Antique Gold */}
        <motion.p
          {...editorialReveal(0, prefersReduced)}
          className="text-[10.5px] font-medium tracking-[0.28em] text-[#B99A62] uppercase"
        >
          {WEDDING_DATA.familyInvite.eyebrow[lang]}
        </motion.p>

        {/* Level 2: Large Editorial Serif Heading in Royal Shiva Blue */}
        <motion.h2
          {...editorialReveal(0.08, prefersReduced)}
          className="font-display mt-2 text-[34px] font-normal leading-tight text-[#143A6B] sm:text-[36px]"
        >
          {WEDDING_DATA.familyInvite.heading[lang]}
        </motion.h2>

        {/* Supporting Line in Muted Taupe */}
        <motion.p
          {...editorialReveal(0.14, prefersReduced)}
          className="mt-3 max-w-[300px] text-[13px] leading-relaxed text-[#786E66]"
        >
          {WEDDING_DATA.familyInvite.blessing[lang]}
        </motion.p>

        {/* Responsive Family Announcement Container with Ornamental Frame Layer */}
        <motion.div
          {...editorialReveal(0.22, prefersReduced)}
          className="relative mt-8 flex min-h-[296px] w-full items-center justify-center sm:min-h-[312px]"
        >
          {/* Decorative Transparent Frame Background Layer */}
          <img
            src={WEDDING_DATA.illustrations.frameFamilyAnnouncement}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full object-fill"
          />

          {/* Properly Structured Responsive Inner Safe Area */}
          <div className="relative z-10 flex w-full flex-col items-center justify-center gap-3.5 px-10 py-14 text-center sm:px-12 sm:py-16">
            {/* FIRST BLOCK: Bride & Darekar Family */}
            <div className="flex flex-col items-center">
              <p className="font-display text-[20px] font-medium leading-snug text-[#403A36] sm:text-[22px]">
                {WEDDING_DATA.familyInvite.brideFull[lang]}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-[#786E66]">
                {WEDDING_DATA.familyInvite.brideParents[lang]}
              </p>
              <p className="mt-0.5 text-[10px] font-medium tracking-[0.18em] text-[#B99A62] uppercase">
                {WEDDING_DATA.familyInvite.brideFamily[lang]}
              </p>
            </div>

            {/* Delicate Antique-Gold Lotus Diamond Separator */}
            <div className="flex items-center gap-2.5" aria-hidden="true">
              <span className="h-[1px] w-8 bg-[#B99A62]/45" />
              <svg viewBox="0 0 18 14" className="h-3 w-4 text-[#B99A62]" fill="none">
                <path
                  d="M9 1.5 C10.8 4.2 11.4 7.4 9 11.5 C6.6 7.4 7.2 4.2 9 1.5 Z"
                  fill="currentColor"
                  fillOpacity="0.85"
                />
                <path
                  d="M9 11 C6 9.8 3.6 7.8 2 5 C4.8 5.4 7.2 7.2 9 11 Z M9 11 C12 9.8 14.4 7.8 16 5 C13.2 5.4 10.8 7.2 9 11 Z"
                  fill="currentColor"
                  fillOpacity="0.55"
                />
              </svg>
              <span className="h-[1px] w-8 bg-[#B99A62]/45" />
            </div>

            {/* SECOND BLOCK: Groom & Ranaware Family */}
            <div className="flex flex-col items-center">
              <p className="font-display text-[20px] font-medium leading-snug text-[#403A36] sm:text-[22px]">
                {WEDDING_DATA.familyInvite.groomFull[lang]}
              </p>
              <p className="mt-1 text-[11px] leading-snug text-[#786E66]">
                {WEDDING_DATA.familyInvite.groomParents[lang]}
              </p>
              <p className="mt-0.5 text-[10px] font-medium tracking-[0.18em] text-[#B99A62] uppercase">
                {WEDDING_DATA.familyInvite.groomFamily[lang]}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
