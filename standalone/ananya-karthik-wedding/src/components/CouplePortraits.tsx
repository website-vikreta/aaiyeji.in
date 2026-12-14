import React from 'react';
import Image from 'next/image';
import brideImg from '@/../public/images/bride.webp';
import groomImg from '@/../public/images/groom.webp';
import { SITE_CONTENT } from '@/../content/site';

export default function CouplePortraits() {
  return (
    <section
      id="couple-names"
      className="relative py-16 px-5 bg-[#5A0F1E] text-center"
    >
      <p className="font-ta text-sm text-[#D4A537] tracking-wider">
        {SITE_CONTENT.copy.blessingTamil}
      </p>
      <p className="mt-2 text-base text-[#FFF8E7]/85 leading-relaxed max-w-sm mx-auto">
        {SITE_CONTENT.copy.welcome}
      </p>

      <div className="mt-10 grid grid-cols-2 gap-4 items-start">
        {/* Bride Portrait */}
        <div className="flex flex-col items-center">
          <div className="relative w-full aspect-[3/4] rounded-t-full border border-[#D4A537]/75 p-1.5 bg-[#3A0A14]">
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
          <h2 className="mt-3 font-en text-[clamp(1.6rem,6vw,2rem)] text-[#D4A537] font-semibold">
            {SITE_CONTENT.couple.bride}
          </h2>
          <p className="mt-0.5 text-xs text-[#FFF8E7]/75 leading-snug">
            {SITE_CONTENT.families.brideFamily}
          </p>
        </div>

        {/* Groom Portrait */}
        <div className="flex flex-col items-center">
          <div className="relative w-full aspect-[3/4] rounded-t-full border border-[#D4A537]/75 p-1.5 bg-[#3A0A14]">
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
          <h2 className="mt-3 font-en text-[clamp(1.6rem,6vw,2rem)] text-[#D4A537] font-semibold">
            {SITE_CONTENT.couple.groom}
          </h2>
          <p className="mt-0.5 text-xs text-[#FFF8E7]/75 leading-snug">
            {SITE_CONTENT.families.groomFamily}
          </p>
        </div>
      </div>

      <p className="mt-6 font-en italic text-xl text-[#D4A537]">
        — {SITE_CONTENT.copy.wedsLabel} —
      </p>
    </section>
  );
}
