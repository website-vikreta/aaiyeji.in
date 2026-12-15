import React from 'react';
import { SITE_CONTENT } from '@/../content/site';

export default function TempleFooter() {
  return (
    <footer className="relative py-16 px-5 bg-[#3A0A14] text-center pb-[calc(4.5rem+env(safe-area-inset-bottom))]">
      {/* Gold Temple Lotus SVG */}
      <svg viewBox="0 0 64 40" className="w-12 h-8 mx-auto mb-3" fill="none" aria-hidden="true">
        <path d="M32 4 C37 14 38 22 32 32 C26 22 27 14 32 4 Z" fill="#D4A537" />
        <path d="M32 13 C42 16 46 25 37 32 C34 27 32 20 32 13 Z" fill="#FFF8E7" fillOpacity="0.85" />
        <path d="M32 13 C22 16 18 25 27 32 C30 27 32 20 32 13 Z" fill="#FFF8E7" fillOpacity="0.85" />
      </svg>

      <p className="font-ta text-base text-[#D4A537]">
        {SITE_CONTENT.copy.footerBlessing}
      </p>
      <p className="mt-2 text-sm tracking-[0.16em] uppercase text-[#FFF8E7]/80">
        {SITE_CONTENT.copy.footerLine}
      </p>
    </footer>
  );
}
