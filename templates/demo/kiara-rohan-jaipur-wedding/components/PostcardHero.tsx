'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import { EXPEDITION_DATA } from '../data/weddingData';

function JaipurSkylineArtwork() {
  return (
    <svg viewBox="0 0 640 220" fill="none" className="w-full h-auto" aria-hidden="true">
      {/* Warm Jaipur Sky */}
      <rect width="640" height="220" fill="#F4D9DC" fillOpacity="0.45" />
      <circle cx="510" cy="64" r="34" fill="#FFF5ED" fillOpacity="0.85" />

      {/* Distant Aravalli Hills */}
      <path d="M0 165 Q120 115 260 155 T520 140 L640 160 L640 220 L0 220 Z" fill="#B8C9A8" fillOpacity="0.45" />

      {/* Left Palace Chhatri & Domes */}
      <path d="M40 220 L40 132 L130 132 L130 220 Z" fill="#E8B8BE" stroke="#A76B78" strokeWidth="1" />
      <path d="M55 132 Q85 92 115 132 Z" fill="#F4D9DC" stroke="#A76B78" strokeWidth="1" />
      <line x1="85" y1="92" x2="85" y2="78" stroke="#C5A36A" strokeWidth="1.4" />

      {/* Center Hawa Mahal Inspired Honeycomb Facade */}
      <path d="M190 220 L190 88 L240 62 L290 42 L340 62 L390 88 L390 220 Z" fill="#F4D9DC" stroke="#A76B78" strokeWidth="1.2" />
      {/* Tiers of Jharokha Windows */}
      {[105, 135, 165].map((y) => (
        <g key={y}>
          {[215, 250, 285, 320, 355].map((x) => (
            <path
              key={x}
              d={`M${x - 8} ${y + 18} L${x - 8} ${y + 6} Q${x} ${y} ${x + 8} ${y + 6} L${x + 8} ${y + 18} Z`}
              fill="#FFF5ED"
              stroke="#A76B78"
              strokeWidth="0.9"
            />
          ))}
        </g>
      ))}
      <circle cx="290" cy="36" r="3" fill="#C5A36A" />

      {/* Right Palace Dome & Arch */}
      <path d="M440 220 L440 118 L555 118 L555 220 Z" fill="#E8B8BE" stroke="#A76B78" strokeWidth="1" />
      <path d="M465 118 Q498 76 530 118 Z" fill="#F4D9DC" stroke="#A76B78" strokeWidth="1" />
      <line x1="498" y1="76" x2="498" y2="62" stroke="#C5A36A" strokeWidth="1.4" />

      {/* Botanical Palms & Foreground Foliage */}
      <path d="M18 220 Q28 160 12 120" stroke="#354B3A" strokeWidth="1.8" />
      <path d="M12 120 Q36 118 46 132 Q26 128 12 120 Z" fill="#71866A" />
      <path d="M12 120 Q-4 128 0 144 Q8 130 12 120 Z" fill="#71866A" />

      <path d="M605 220 Q595 162 612 118" stroke="#354B3A" strokeWidth="1.8" />
      <path d="M612 118 Q585 116 575 130 Q596 126 612 118 Z" fill="#71866A" />
      <path d="M612 118 Q632 126 628 142 Q618 128 612 118 Z" fill="#71866A" />

      {/* Subtle Peacock Silhouette Perched on Terrace */}
      <path
        d="M158 192 C164 182, 174 184, 176 192 C180 200, 198 206, 206 214 C188 214, 170 210, 158 202 Z"
        fill="#354B3A"
      />
      <circle cx="163" cy="184" r="3" fill="#354B3A" />
    </svg>
  );
}

export default function PostcardHero({
  isOpened,
  onOpen,
}: {
  isOpened: boolean;
  onOpen: () => void;
}) {
  return (
    <section
      id="postcard-hero"
      className="relative min-h-screen w-full bg-[#F4D9DC]/45 film-grain flex items-center justify-center px-4 py-10 sm:py-14 overflow-hidden"
    >
      {/* Postcard Outer Envelope / Card */}
      <motion.div
        initial={{ opacity: 0, y: 26, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: isOpened ? 0 : -0.8 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-5xl bg-[#FFF5ED] p-2.5 sm:p-3.5 shadow-[0_32px_80px_-22px_rgba(53,75,58,0.28)]"
      >
        {/* Airmail Striped Rim */}
        <div className="airmail-border p-1.5 sm:p-2">
          <div className="bg-[#FFF5ED] p-5 sm:p-8 lg:p-10">
            {/* Top Postcard Header & Postage Stamp */}
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#C5A36A]/35 pb-5">
              <div>
                <p className="font-sans text-[10px] sm:text-xs tracking-[0.32em] uppercase text-[#71866A]">
                  {EXPEDITION_DATA.postcard.header}
                </p>
                <p className="mt-1 font-hand text-2xl sm:text-3xl text-[#A76B78]">
                  {EXPEDITION_DATA.postcard.subhead}
                </p>
              </div>

              {/* Vintage Perforated Stamp + Postmark */}
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex w-16 h-16 rounded-full border border-dashed border-[#A76B78]/65 items-center justify-center text-center p-1 -rotate-12">
                  <span className="font-sans text-[7px] leading-tight tracking-[0.16em] uppercase text-[#A76B78]">
                    {EXPEDITION_DATA.postcard.postmark}
                  </span>
                </div>
                <div className="w-16 h-20 border-2 border-dashed border-[#C5A36A] bg-[#F4D9DC]/50 p-1.5 flex flex-col items-center justify-between text-center">
                  <span className="font-sans text-[7px] tracking-[0.18em] uppercase text-[#354B3A]">
                    ROYAL POST
                  </span>
                  <span className="font-heading italic text-lg text-[#A76B78]">21</span>
                  <span className="font-sans text-[7px] tracking-[0.16em] uppercase text-[#71866A]">
                    FEB 2027
                  </span>
                </div>
              </div>
            </div>

            {/* Postcard Split: Illustrated Jaipur Skyline + Invitation Message */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6 items-center">
              <div className="lg:col-span-7 border border-[#C5A36A]/45 p-2 bg-[#FFF5ED]">
                <JaipurSkylineArtwork />
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-[#C5A36A]/35 lg:pl-8 text-center lg:text-left">
                <p className="font-sans text-[10px] tracking-[0.26em] uppercase text-[#71866A]">
                  To Our Dearest Family &amp; Friends
                </p>

                <h1 className="mt-3 font-heading text-3xl sm:text-5xl text-[#354B3A] leading-[1.08]">
                  {EXPEDITION_DATA.couple.bride.toUpperCase()}
                  <span className="block font-serif italic text-2xl text-[#A76B78] my-1">
                    &amp;
                  </span>
                  {EXPEDITION_DATA.couple.groom.toUpperCase()}
                </h1>

                <p className="mt-4 font-sans text-xs sm:text-sm tracking-[0.28em] uppercase text-[#A76B78] font-medium">
                  {EXPEDITION_DATA.couple.weddingDate.toUpperCase()} · JAIPUR
                </p>

                <p className="mt-4 font-hand text-xl sm:text-2xl text-[#354B3A]/85 leading-snug">
                  {EXPEDITION_DATA.postcard.backNote}
                </p>

                <div className="mt-6">
                  {!isOpened ? (
                    <button
                      type="button"
                      onClick={onOpen}
                      className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#354B3A] text-[#FFF5ED] hover:bg-[#A76B78] font-sans text-xs tracking-[0.22em] uppercase font-medium transition-colors shadow-md"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {EXPEDITION_DATA.postcard.ctaLabel}
                    </button>
                  ) : (
                    <a
                      href="#travel-journal"
                      className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.24em] uppercase text-[#A76B78] hover:text-[#354B3A]"
                    >
                      <span>Postcard Unfolded · Begin the Expedition</span>
                      <span>↓</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
