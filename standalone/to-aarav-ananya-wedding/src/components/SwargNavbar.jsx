import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { weddingConfig } from '../data/weddingConfig';
import { swargAudio } from '../utils/swargAudio';

const links = [
  { label: 'Couple', href: '#couple' },
  { label: 'Celebrations', href: '#celebrations' },
  { label: 'Venue', href: '#venue' },
  { label: 'RSVP', href: '#rsvp' },
];

export default function SwargNavbar() {
  const [visible, setVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const [audioState, setAudioState] = useState(swargAudio.getState());

  useEffect(() => {
    const unsubscribe = swargAudio.subscribe(setAudioState);
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.55);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      unsubscribe();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const togglePlay = async () => {
    if (audioState.isPlaying) {
      swargAudio.pause();
    } else {
      await swargAudio.play({ fromUserToggle: true });
    }
  };

  const toggleMute = () => {
    swargAudio.setMuted(!audioState.isMuted);
  };

  const statusLabel = audioState.isPlaying
    ? 'Music: On'
    : audioState.awaitingInteraction && !audioState.userDisabled
    ? 'Tap for Music'
    : 'Music: Off';

  return (
    <>
      {/* Discreet Persistent Music Control */}
      <div
        aria-label="Wedding music player"
        className="fixed bottom-4 right-4 sm:top-4 sm:bottom-auto z-[60] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FDFBF7]/95 backdrop-blur-md border border-[#C69C4D]/55 text-[#214E3D] shadow-md"
      >
        <button
          type="button"
          onClick={togglePlay}
          aria-label={audioState.isPlaying ? 'Pause music' : 'Play music'}
          className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider font-medium px-1.5 py-0.5 cursor-pointer hover:text-[#9C7832]"
        >
          {audioState.isPlaying ? (
            <Pause className="w-3.5 h-3.5" />
          ) : (
            <Play className="w-3.5 h-3.5" />
          )}
          <span>{statusLabel}</span>
        </button>

        {/* Subtle Visual Music Indicator */}
        <span aria-hidden="true" className="inline-flex items-end gap-[2px] h-3 px-1">
          {[0, 1, 2].map((bar) => (
            <span
              key={bar}
              className={`w-[2px] rounded-full bg-[#C69C4D] transition-all duration-300 ${
                audioState.isPlaying && !audioState.isMuted
                  ? bar === 1
                    ? 'h-3 animate-pulse'
                    : 'h-2 animate-pulse'
                  : 'h-1 opacity-40'
              }`}
            />
          ))}
        </span>

        {audioState.isPlaying && (
          <button
            type="button"
            onClick={toggleMute}
            aria-label={audioState.isMuted ? 'Unmute music' : 'Mute music'}
            className="p-1 text-[#9C7832] hover:text-[#214E3D] cursor-pointer"
          >
            {audioState.isMuted ? (
              <VolumeX className="w-3.5 h-3.5" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
          </button>
        )}
      </div>

      <AnimatePresence>
        {visible && (
          <motion.header
            initial={{ y: -64, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -64, opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-2xl"
          >
            <div className="rounded-full bg-[#FDFBF7]/95 backdrop-blur-md border border-[#C69C4D]/40 shadow-[0_8px_30px_rgba(59,47,47,0.08)] px-5 py-2.5 flex items-center justify-between">
              <a
                href="#gates-of-heaven"
                className="font-royal text-sm sm:text-base tracking-[0.18em] text-[#214E3D] font-semibold"
              >
                {weddingConfig.gates.coupleDisplay}
              </a>

              <nav className="hidden md:flex items-center gap-6">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-xs uppercase tracking-[0.16em] text-[#3B2F2F]/85 hover:text-[#9C7832] transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <button
                type="button"
                onClick={() => setOpen((p) => !p)}
                aria-label="Toggle menu"
                className="md:hidden p-1.5 text-[#214E3D]"
              >
                {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

            {open && (
              <div className="mt-2 rounded-2xl bg-[#FDFBF7]/95 backdrop-blur-md border border-[#C69C4D]/35 p-4 shadow-xl md:hidden flex flex-col gap-2.5 text-center">
                {links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="text-xs uppercase tracking-[0.2em] py-1.5 text-[#3B2F2F] hover:text-[#9C7832]"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </motion.header>
        )}
      </AnimatePresence>
    </>
  );
}
