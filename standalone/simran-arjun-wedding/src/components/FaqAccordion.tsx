'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FaqItem, Lang } from '@/data/wedding';

export default function FaqAccordion({ items, lang }: { items: FaqItem[]; lang: Lang }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="max-w-2xl mx-auto space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.q}
            className="rounded-2xl border border-gold/45 bg-cream/65 backdrop-blur-md overflow-hidden"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span
                className={`text-lg sm:text-xl font-semibold text-maroon ${
                  lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-heading'
                }`}
              >
                {item.q}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-rani shrink-0 transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div
                className={`px-5 pb-4 text-sm text-maroon/85 border-t border-gold/25 pt-3 ${
                  lang === 'pa' ? 'font-gurmukhi lang-pa' : 'font-sans leading-relaxed'
                }`}
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
