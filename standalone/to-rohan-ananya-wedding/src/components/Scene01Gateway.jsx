import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

export default function Scene01Gateway({ hasEntered, onEnter }) {
  return (
    <section
      id="gateway"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* Subtle radial focus behind hero typography so Mount Fuji & Sakura shine */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(13,12,11,0.58)_0%,rgba(13,12,11,0.18)_60%,rgba(13,12,11,0.45)_100%)]"
      />

      {/* Sliding Shoji Paper Doors Curtain */}
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: hasEntered ? '-100%' : 0 }}
        transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
        className="pointer-events-none fixed inset-y-0 left-0 z-30 w-1/2 border-r border-[#c6a769]/30 bg-[#15120f]/95 shoji-grid will-change-transform"
      />
      <motion.div
        initial={{ x: 0 }}
        animate={{ x: hasEntered ? '100%' : 0 }}
        transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1] }}
        className="pointer-events-none fixed inset-y-0 right-0 z-30 w-1/2 border-l border-[#c6a769]/30 bg-[#15120f]/95 shoji-grid will-change-transform"
      />

      {/* Central Editorial Gateway Content */}
      <div className="relative z-30 mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mb-6 inline-flex items-center gap-3 border border-[#c6a769]/50 bg-[#0d0c0b]/80 px-5 py-2"
        >
          <span className="font-jp text-sm tracking-[0.35em] text-[#eabec8]">
            {weddingConfig.brand.japaneseTitle}
          </span>
          <span className="h-3 w-[1px] bg-[#c6a769]/40" />
          <span className="text-[11px] tracking-[0.28em] text-[#f7f3eb] uppercase">
            Scene 01 · The Gateway
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="font-serif-editorial text-4xl font-medium tracking-[0.16em] text-[#f7f3eb] uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)] sm:text-6xl md:text-7xl"
        >
          {weddingConfig.brand.title}
        </motion.h1>

        <div className="mx-auto my-6 h-[1px] w-32 bg-gradient-to-r from-transparent via-[#c6a769] to-transparent" />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mx-auto max-w-xl font-serif-editorial text-lg italic tracking-[0.06em] text-[#f7f3eb] drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] sm:text-2xl"
        >
          &ldquo;{weddingConfig.brand.tagline}&rdquo;
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <button
            type="button"
            onClick={onEnter}
            className="border border-[#c6a769] bg-[#8c1d18]/95 px-9 py-4 text-xs font-medium tracking-[0.3em] text-[#f7f3eb] uppercase shadow-[0_10px_35px_rgba(0,0,0,0.65)] transition-colors duration-300 hover:bg-[#a1221c]"
          >
            {weddingConfig.brand.ctaEnter}
          </button>

          {hasEntered && (
            <a
              href="#reveal"
              className="mt-4 flex flex-col items-center gap-1 text-[10px] tracking-[0.25em] text-[#f7f3eb] uppercase drop-shadow"
            >
              <span>Scroll to begin</span>
              <ChevronDown className="h-4 w-4 animate-bounce text-[#eabec8]" />
            </a>
          )}
        </motion.div>
      </div>
    </section>
  );
}
