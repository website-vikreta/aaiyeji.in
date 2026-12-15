import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { weddingConfig } from '../../config/weddingConfig';

interface CinematicLoaderProps {
  progress: number;
  onSkip: () => void;
}

export function CinematicLoader({ progress, onSkip }: CinematicLoaderProps) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: 'easeInOut' } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#12060b] px-6 text-center"
    >
      <div className="relative mb-8 flex h-28 w-28 items-center justify-center">
        <div className="absolute inset-0 animate-spin rounded-full border border-[#e88424]/35 border-t-[#e88424]" />
        <div
          className="absolute inset-3 animate-spin rounded-full border border-[#e5c17b]/30 border-b-[#e5c17b]"
          style={{ animationDirection: 'reverse', animationDuration: '4s' }}
        />
        <Sparkles className="h-7 w-7 text-[#e5c17b]" />
      </div>

      <p className="font-tech text-xs tracking-[0.35em] text-[#e5c17b] uppercase">
        {weddingConfig.projectTag}
      </p>
      <h1 className="font-display mt-3 text-2xl tracking-[0.2em] text-[#fdf6eb] sm:text-3xl">
        {weddingConfig.couple.combinedMonogram}
      </h1>
      <p className="mt-2 max-w-md text-xs tracking-[0.22em] text-[#f3dfd3]/75 uppercase">
        Preparing Royal Mandap &amp; Celestial Portals
      </p>

      <div className="mt-8 w-full max-w-xs">
        <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full bg-gradient-to-r from-[#8b1538] via-[#e88424] to-[#e5c17b] transition-all duration-300"
            style={{ width: `${Math.min(100, progress)}%` }}
          />
        </div>
        <div className="mt-3 flex items-center justify-between text-[11px] font-tech tracking-widest text-[#f3dfd3]/65">
          <span>ROYAL INVITATION</span>
          <span>{Math.round(progress)}%</span>
        </div>
      </div>

      <button
        type="button"
        onClick={onSkip}
        className="mt-8 rounded-full border border-[#e5c17b]/25 px-5 py-2 font-tech text-[11px] tracking-[0.2em] text-[#f3dfd3]/80 uppercase transition hover:border-[#e5c17b] hover:text-white"
      >
        Skip Intro
      </button>
    </motion.div>
  );
}
