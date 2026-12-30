'use client';

import React from 'react';
import { Lang } from '@/data/wedding';

interface LanguageSwitchProps {
  lang: Lang;
  onChange: (next: Lang) => void;
}

export default function LanguageSwitch({ lang, onChange }: LanguageSwitchProps) {
  return (
    <div
      role="group"
      aria-label="Language switcher"
      className="fixed top-4 right-4 z-50 inline-flex items-center rounded-full bg-cream/85 backdrop-blur-md border border-gold/60 p-1 shadow-md"
    >
      <button
        type="button"
        onClick={() => onChange('pa')}
        className={`px-3 py-1 rounded-full text-xs font-gurmukhi transition-colors duration-300 ${
          lang === 'pa'
            ? 'bg-marigold text-cream font-semibold shadow-sm'
            : 'text-maroon/80 hover:text-maroon'
        }`}
      >
        ਪੰਜਾਬੀ
      </button>
      <button
        type="button"
        onClick={() => onChange('en')}
        className={`px-3 py-1 rounded-full text-xs font-sans tracking-wider transition-colors duration-300 ${
          lang === 'en'
            ? 'bg-marigold text-cream font-semibold shadow-sm'
            : 'text-maroon/80 hover:text-maroon'
        }`}
      >
        EN
      </button>
    </div>
  );
}
