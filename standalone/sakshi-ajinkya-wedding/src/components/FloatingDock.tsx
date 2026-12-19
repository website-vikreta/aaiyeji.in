import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Music, VolumeX } from 'lucide-react';
import { WEDDING_DATA, type Language } from '../data/weddingData';
import { EASE_SILK, SPRING_SOFT } from '../lib/motion';

interface FloatingDockProps {
  lang: Language;
  visible: boolean;
  audioAvailable: boolean;
  isPlaying: boolean;
  onToggleAudio: () => void;
}

/**
 * Royal Mahadev–Parvati floating background music control.
 * - Deep midnight blue (#0E294D) circular button with thin antique-gold border (#B99A62)
 * - Music ON: warm metallic gold Music icon with delicate animated golden sound-wave ripple
 * - Music OFF: warm metallic gold muted-speaker icon with no animation
 */
export function FloatingDock({
  lang,
  visible,
  audioAvailable,
  isPlaying,
  onToggleAudio,
}: FloatingDockProps) {
  const prefersReduced = useReducedMotion() ?? false;

  if (!audioAvailable) {
    return null;
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.88, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 6 }}
          transition={{ duration: 0.55, delay: 0.35, ease: EASE_SILK }}
          className="pointer-events-none fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 z-40 flex w-full max-w-[430px] -translate-x-1/2 justify-end px-5 md:max-w-[460px]"
        >
          <div className="pointer-events-auto relative flex items-center justify-center">
            {/* Subtle animated golden sound-wave rings when music is ON */}
            {isPlaying && !prefersReduced && (
              <>
                <span
                  aria-hidden="true"
                  className="animate-gold-wave-1 pointer-events-none absolute inset-0 rounded-full border border-[#DFC48C]/45"
                />
                <span
                  aria-hidden="true"
                  className="animate-gold-wave-2 pointer-events-none absolute inset-0 rounded-full border border-[#B99A62]/35"
                />
              </>
            )}

            <motion.button
              type="button"
              whileTap={{ scale: 0.92 }}
              transition={SPRING_SOFT}
              onClick={onToggleAudio}
              aria-pressed={isPlaying}
              aria-label={
                isPlaying
                  ? WEDDING_DATA.dock.audioMuteLabel[lang]
                  : WEDDING_DATA.dock.audioPlayLabel[lang]
              }
              title={
                isPlaying
                  ? WEDDING_DATA.dock.audioMuteLabel[lang]
                  : WEDDING_DATA.dock.audioPlayLabel[lang]
              }
              className="relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#B99A62]/80 bg-[#0E294D]/95 text-[#DFC48C] shadow-[0_8px_22px_rgba(14,41,77,0.32)] backdrop-blur-md transition-all duration-300 hover:border-[#DFC48C] hover:bg-[#143A6B] hover:shadow-[0_6px_22px_rgba(185,154,98,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B99A62]"
            >
              {/* Delicate inner antique-gold hairline rim */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-[3px] rounded-full border border-[#B99A62]/25"
              />

              <AnimatePresence mode="wait" initial={false}>
                {isPlaying ? (
                  <motion.span
                    key="music-on"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.2, ease: EASE_SILK }}
                    className="relative flex items-center justify-center gap-[3px]"
                  >
                    <Music className="h-[15px] w-[15px] text-[#DFC48C]" strokeWidth={1.85} />
                    <span
                      aria-hidden="true"
                      className="flex h-2.5 items-end gap-[1.5px]"
                    >
                      <span className="animate-eq-1 h-full w-[1.5px] origin-bottom rounded-full bg-[#DFC48C]" />
                      <span className="animate-eq-2 h-full w-[1.5px] origin-bottom rounded-full bg-[#B99A62]" />
                    </span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="music-off"
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.85 }}
                    transition={{ duration: 0.2, ease: EASE_SILK }}
                    className="relative flex items-center justify-center"
                  >
                    <VolumeX className="h-[17px] w-[17px] text-[#B99A62]" strokeWidth={1.75} />
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
