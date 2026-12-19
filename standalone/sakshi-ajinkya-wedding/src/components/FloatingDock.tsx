import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { WEDDING_DATA, type Language } from '../data/weddingData';
import { SPRING_SOFT } from '../lib/motion';

interface FloatingDockProps {
  lang: Language;
  audioAvailable: boolean;
  isPlaying: boolean;
  onToggleAudio: () => void;
}

/**
 * Minimal ambient audio control dock (only visible if ambient-flute.mp3 exists).
 * Language switching is handled strictly via dedicated URL routes (/ and /en).
 */
export function FloatingDock({
  lang,
  audioAvailable,
  isPlaying,
  onToggleAudio,
}: FloatingDockProps) {
  if (!audioAvailable) {
    return null;
  }

  return (
    <div className="pointer-events-none fixed bottom-4 left-1/2 z-40 flex w-full max-w-[430px] -translate-x-1/2 justify-end px-4 md:max-w-[460px]">
      <div className="pointer-events-auto flex items-center">
        <motion.button
          whileTap={{ scale: 0.92 }}
          transition={SPRING_SOFT}
          onClick={onToggleAudio}
          aria-label={
            isPlaying
              ? WEDDING_DATA.dock.audioMuteLabel[lang]
              : WEDDING_DATA.dock.audioPlayLabel[lang]
          }
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#B99A62]/45 bg-[#FDF6EC]/88 text-[#B99A62] shadow-[0_6px_20px_rgba(20,58,107,0.08)] backdrop-blur-md transition-colors hover:border-[#B99A62]/80"
        >
          {isPlaying ? (
            <span className="flex h-3.5 items-end gap-[2.5px]" aria-hidden="true">
              <span className="animate-eq-1 h-full w-[2px] origin-bottom rounded-full bg-[#B99A62]" />
              <span className="animate-eq-2 h-full w-[2px] origin-bottom rounded-full bg-[#B99A62]" />
              <span className="animate-eq-3 h-full w-[2px] origin-bottom rounded-full bg-[#B99A62]" />
            </span>
          ) : (
            <VolumeX className="h-4 w-4 text-[#6E6259]" strokeWidth={1.75} />
          )}
          <span className="sr-only">
            {isPlaying ? <Volume2 /> : <VolumeX />}
          </span>
        </motion.button>
      </div>
    </div>
  );
}
