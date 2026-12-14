import React from 'react';
import Image from 'next/image';
import brideImg from '@/../public/images/bride.webp';
import groomImg from '@/../public/images/groom.webp';
import { SITE_CONTENT } from '@/../content/site';

function ArchStar() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="twinkle-star w-4 h-4 text-[#E3C98B] mx-auto -mb-2 relative z-10"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z" />
    </svg>
  );
}

export default function CoupleArchPortraits() {
  return (
    <section
      id="couple-names"
      className="relative py-16 px-5 bg-gradient-to-b from-[#0B1437] via-[#1B2A6B]/35 to-[#0B1437] text-center"
    >
      <p className="font-hi text-base text-[#E3C98B]">{SITE_CONTENT.copy.invitedLineHindi}</p>
      <p className="mt-2 text-base text-[#C9D1E6] leading-relaxed max-w-sm mx-auto">
        {SITE_CONTENT.copy.welcome}
      </p>

      <div className="mt-10 grid grid-cols-2 gap-4 items-start">
        <div className="flex flex-col items-center">
          <ArchStar />
          <div className="relative w-full aspect-[3/4] rounded-t-full border border-[#C9D1E6]/65 p-1.5 bg-[#0B1437]/80">
            <div className="relative w-full h-full rounded-t-full overflow-hidden">
              <Image
                src={brideImg}
                alt={SITE_CONTENT.couple.brideFull}
                fill
                placeholder="blur"
                sizes="(max-width: 480px) 44vw, 210px"
                className="object-cover object-top"
              />
            </div>
          </div>
          <h2 className="mt-3 font-en text-[clamp(1.6rem,6vw,2rem)] text-[#E3C98B] font-semibold">
            {SITE_CONTENT.couple.bride}
          </h2>
          <p className="mt-0.5 text-xs text-[#C9D1E6]/80 leading-snug">
            {SITE_CONTENT.families.brideFamily}
          </p>
        </div>

        <div className="flex flex-col items-center">
          <ArchStar />
          <div className="relative w-full aspect-[3/4] rounded-t-full border border-[#C9D1E6]/65 p-1.5 bg-[#0B1437]/80">
            <div className="relative w-full h-full rounded-t-full overflow-hidden">
              <Image
                src={groomImg}
                alt={SITE_CONTENT.couple.groomFull}
                fill
                placeholder="blur"
                sizes="(max-width: 480px) 44vw, 210px"
                className="object-cover object-top"
              />
            </div>
          </div>
          <h2 className="mt-3 font-en text-[clamp(1.6rem,6vw,2rem)] text-[#E3C98B] font-semibold">
            {SITE_CONTENT.couple.groom}
          </h2>
          <p className="mt-0.5 text-xs text-[#C9D1E6]/80 leading-snug">
            {SITE_CONTENT.families.groomFamily}
          </p>
        </div>
      </div>

      <p className="mt-6 font-en italic text-xl text-[#C9D1E6]">
        — {SITE_CONTENT.copy.andLabel} —
      </p>
    </section>
  );
}
