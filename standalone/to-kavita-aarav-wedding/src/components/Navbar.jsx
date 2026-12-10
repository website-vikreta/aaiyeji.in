import React, { useEffect, useState } from 'react';
import { weddingData } from '../data/weddingData';

const NAV_ITEMS = [
  { label: 'Invitation', href: '#hero' },
  { label: 'Procession', href: '#car-transition' },
  { label: 'Story', href: '#story' },
  { label: 'Diary', href: '#events' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Palace', href: '#venue' },
  { label: 'RSVP', href: '#rsvp' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
        scrolled
          ? 'bg-ivory/90 backdrop-blur-md border-b border-gold/30 py-2.5 shadow-sm'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
        <a
          href="#hero"
          className="font-editorial text-xs sm:text-sm tracking-[0.26em] uppercase text-wine hover:text-burgundy transition-colors"
        >
          {weddingData.couple.monogram}
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-editorial text-[11px] tracking-[0.2em] uppercase text-wine/80 hover:text-burgundy transition-colors"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#rsvp"
          className="font-editorial text-[11px] tracking-[0.2em] uppercase px-3.5 py-1.5 border border-gold/60 text-burgundy hover:bg-burgundy hover:text-ivory transition-colors"
        >
          RSVP
        </a>
      </div>
    </header>
  );
}
