import React from 'react';
import { SITE_CONTENT } from '@/../content/site';

export default function MidnightFooter() {
  return (
    <footer className="relative py-16 px-5 bg-gradient-to-b from-transparent to-[#070D26] text-center pb-[calc(4.5rem+env(safe-area-inset-bottom))]">
      <svg viewBox="0 0 48 48" className="w-9 h-9 mx-auto mb-3" fill="none" aria-hidden="true">
        <path
          d="M28 8 A14 14 0 1 0 38 30 A11 11 0 1 1 28 8 Z"
          fill="#E3C98B"
        />
        <circle cx="35" cy="14" r="2" fill="#F4F1E8" />
      </svg>

      <p className="font-hi text-base text-[#E3C98B]">
        {SITE_CONTENT.copy.footerBlessing}
      </p>
      <p className="mt-2 text-sm tracking-[0.16em] uppercase text-[#C9D1E6]/80">
        {SITE_CONTENT.copy.footerLine}
      </p>
    </footer>
  );
}
