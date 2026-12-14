'use client';

import React from 'react';
import { Lang } from '@/data/wedding';

interface LanguageToggleProps {
  lang: Lang;
  onChange: (next: Lang) => void;
}

export default function LanguageToggle({ lang, onChange }: LanguageToggleProps) {
  return (
    <div
      role="group"
      aria-label="Language switch"
      className="fixed top-4 right-4 z-50 inline-flex rounded-full bg-[#2a0f3a]/92 border border-[#c9a24a] p-1 shadow-lg backdrop-blur-sm"
    >
      <button
        type="button"
        onClick={() => onChange('mr')}
        className={`px-3.5 py-1 rounded-full text-xs font-marathiBody transition-colors ${
          lang === 'mr'
            ? 'bg-[#fbf1df] text-[#2a0f3a] font-semibold'
            : 'text-[#fbf1df] hover:text-[#c9a24a]'
        }`}
      >
        मराठी
      </button>
      <button
        type="button"
        onClick={() => onChange('en')}
        className={`px-3.5 py-1 rounded-full text-xs font-serif tracking-wider transition-colors ${
          lang === 'en'
            ? 'bg-[#fbf1df] text-[#2a0f3a] font-semibold'
            : 'text-[#fbf1df] hover:text-[#c9a24a]'
        }`}
      >
        EN
      </button>
    </div>
  );
}
