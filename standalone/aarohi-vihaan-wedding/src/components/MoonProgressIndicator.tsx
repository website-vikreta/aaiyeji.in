'use client';

import React, { useEffect, useState } from 'react';

export default function MoonProgressIndicator() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mask offset moves from 14 (thin crescent) to 30 (full moon)
  const maskOffset = 14 + progress * 18;

  return (
    <div
      className="fixed top-[calc(10px+env(safe-area-inset-top))] left-1/2 -translate-x-1/2 z-40 pointer-events-none"
      aria-hidden="true"
    >
      <div className="px-3 py-1.5 rounded-full bg-[#0B1437]/75 border border-[#C9D1E6]/35 backdrop-blur-sm flex items-center gap-2 shadow-md">
        <svg viewBox="0 0 28 28" className="w-4 h-4">
          <defs>
            <mask id="top-moon-mask">
              <rect width="28" height="28" fill="white" />
              <circle cx={maskOffset} cy="12" r="9.5" fill="black" />
            </mask>
          </defs>
          <circle cx="14" cy="14" r="10" fill="#E3C98B" mask="url(#top-moon-mask)" />
        </svg>
        <span className="text-[10px] tracking-[0.2em] uppercase text-[#C9D1E6]">
          {Math.round(progress * 100)}%
        </span>
      </div>
    </div>
  );
}
