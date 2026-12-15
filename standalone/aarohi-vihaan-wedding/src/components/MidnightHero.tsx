import React from 'react';
import Image from 'next/image';
import heroImg from '@/../public/images/hero.webp';
import { SITE_CONTENT } from '@/../content/site';

export default function MidnightHero() {
  return (
    <section
      id="hero"
      className="relative h-[100svh] w-full flex flex-col justify-end overflow-hidden"
    >
      <Image
        src={heroImg}
        alt="Jaipur haveli courtyard under the crescent moon"
        fill
        priority
        sizes="(max-width: 480px) 100vw, 480px"
        className="object-cover object-center opacity-80"
      />

      {/* Transparent top letting starfield shine, blending smoothly into #0B1437 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,20,55,0.25) 0%, rgba(11,20,55,0.15) 45%, rgba(11,20,55,0.92) 88%, #0B1437 100%)',
        }}
      />

      <div className="relative z-10 px-6 pb-14 text-center">
        <p className="font-hi text-base text-[#E3C98B]">
          {SITE_CONTENT.copy.openingHindi} · {SITE_CONTENT.copy.invitedLineHindi}
        </p>
        <p className="mt-1 font-hi text-lg text-[#C9D1E6]">
          {SITE_CONTENT.couple.hindiNames}
        </p>
        <h1 className="mt-2 font-en text-[clamp(2.6rem,11vw,3.5rem)] leading-[1.05] font-semibold text-[#F4F1E8]">
          {SITE_CONTENT.couple.namesCombined}
        </h1>
        <p className="mt-3 text-base text-[#C9D1E6] leading-relaxed">
          {SITE_CONTENT.copy.tagline}
        </p>
        <p className="mt-4 inline-block px-4 py-1.5 border border-[#C9D1E6]/50 bg-[#0B1437]/70 text-xs tracking-[0.22em] uppercase text-[#E3C98B]">
          {SITE_CONTENT.couple.weddingDate} · {SITE_CONTENT.couple.city}
        </p>
      </div>
    </section>
  );
}
