import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { WEDDING_DATA, type Language } from './data/weddingData';
import { FloatingDock } from './components/FloatingDock';
import { IntroGate } from './components/IntroGate';
import { HeroSection } from './components/HeroSection';
import { FamilyInvite } from './components/FamilyInvite';
import { PolaroidGallery } from './components/PolaroidGallery';
import { ScratchDateCard } from './components/ScratchDateCard';
import { CountdownSection } from './components/CountdownSection';
import { EventsDeck } from './components/EventsDeck';
import { VenueSection } from './components/VenueSection';
import { ClosingFooter } from './components/ClosingFooter';
import { SiteFooter } from './components/SiteFooter';
import { MahadevDivider } from './components/MahadevDivider';
import { ScrollFallingPetals } from './components/ScrollFallingPetals';

function getRouteLanguage(): Language {
  if (typeof window === 'undefined') return 'mr';
  if (document.documentElement.lang?.toLowerCase() === 'en') {
    return 'en';
  }
  const path = window.location.pathname.toLowerCase();
  if (/\/en(\/|$)/.test(path)) {
    return 'en';
  }
  return 'mr';
}

export default function App() {
  const [lang] = useState<Language>(() => getRouteLanguage());
  const [gateOpen, setGateOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('skipIntro') === '1';
  });
  const [audioAvailable, setAudioAvailable] = useState<boolean>(() =>
    Boolean(WEDDING_DATA.audio.src)
  );
  const [isPlaying, setIsPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);
  const userPausedRef = useRef(false);
  const gateOpenedRef = useRef(gateOpen);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.documentElement.lang = lang === 'mr' ? 'mr' : 'en';
  }, [lang]);

  const clearFadeInterval = useCallback(() => {
    if (fadeIntervalRef.current !== null) {
      window.clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  }, []);

  /**
   * Initialize a single HTMLAudioElement instance once (never autoplays).
   * Native play/pause/error listeners keep React state strictly synced
   * with actual playback state and prevent duplicate audio instances.
   */
  const getOrCreateAudio = useCallback((): HTMLAudioElement | null => {
    if (!WEDDING_DATA.audio.src) return null;
    if (audioRef.current) return audioRef.current;

    const audio = new Audio(WEDDING_DATA.audio.src);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = 0.45;
    audioRef.current = audio;
    return audio;
  }, []);

  useEffect(() => {
    const audio = getOrCreateAudio();
    if (!audio) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleError = () => {
      clearFadeInterval();
      setIsPlaying(false);
      setAudioAvailable(false);
    };

    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('error', handleError);

    return () => {
      clearFadeInterval();
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audioRef.current = null;
    };
  }, [getOrCreateAudio, clearFadeInterval]);

  const startOrResumeAudio = useCallback(
    (smoothFade: boolean) => {
      const audio = getOrCreateAudio();
      if (!audio) return;

      clearFadeInterval();

      const targetVolume = 0.45;
      if (smoothFade) {
        audio.volume = 0.06;
      } else {
        audio.volume = targetVolume;
      }

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
            if (!smoothFade) return;
            const steps = 28;
            const stepMs = 1400 / steps;
            let current = 0;
            fadeIntervalRef.current = window.setInterval(() => {
              current += 1;
              if (!audioRef.current || audioRef.current.paused) {
                clearFadeInterval();
                return;
              }
              audioRef.current.volume = Math.min(
                targetVolume,
                0.06 + (current / steps) * (targetVolume - 0.06)
              );
              if (current >= steps) {
                clearFadeInterval();
              }
            }, stepMs);
          })
          .catch(() => {
            clearFadeInterval();
            setIsPlaying(false);
          });
      }
    },
    [getOrCreateAudio, clearFadeInterval]
  );

  const handleOpenInvitation = useCallback(() => {
    if (gateOpenedRef.current) return;
    gateOpenedRef.current = true;
    setGateOpen(true);
    if (audioAvailable && !userPausedRef.current) {
      startOrResumeAudio(true);
    }
  }, [audioAvailable, startOrResumeAudio]);

  const handleToggleAudio = useCallback(() => {
    const audio = getOrCreateAudio();
    if (!audio) return;

    if (!audio.paused) {
      clearFadeInterval();
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
    } else {
      userPausedRef.current = false;
      startOrResumeAudio(false);
    }
  }, [getOrCreateAudio, clearFadeInterval, startOrResumeAudio]);

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative min-h-[100svh] w-full overflow-x-clip ${
          lang === 'mr' ? 'lang-mr' : ''
        }`}
      >
        {/* Opening Divine Invitation Gate */}
        <AnimatePresence>
          {!gateOpen && (
            <IntroGate lang={lang} onOpen={handleOpenInvitation} />
          )}
        </AnimatePresence>

        {/* One Continuous Editorial Canvas (overflow-x-clip preserves position: sticky) */}
        <main className="continuous-canvas relative mx-auto min-h-[100svh] w-full max-w-[430px] overflow-x-clip md:max-w-[460px] md:border-x md:border-[#B99A62]/20 md:shadow-[0_24px_80px_rgba(20,58,107,0.08)]">
          {/* Subtle Top Scroll Progress Hairline */}
          <div className="pointer-events-none fixed top-0 left-1/2 z-40 h-[2px] w-full max-w-[430px] -translate-x-1/2 overflow-hidden md:max-w-[460px]">
            <motion.div
              style={{ scaleX }}
              className="h-full w-full origin-left bg-gradient-to-r from-[#B99A62]/40 via-[#DFC48C] to-[#B99A62]"
            />
          </div>

          {/* Scroll-Driven Cascading Watercolor Lotus Petals */}
          <ScrollFallingPetals />

          {/* 1. Hero — A Divine Love Story */}
          <HeroSection lang={lang} isRevealed={gateOpen} />

          {/* Continuous Handmade Ivory Stationery Body (Paper Grain + Subtle Damask + Outer Hairlines) */}
          <div className="relative">
            {/* Subtle embossed tone-on-tone Indian damask watermark */}
            <div
              aria-hidden="true"
              className="stationery-damask pointer-events-none absolute inset-0 z-0 opacity-[0.58]"
            />
            {/* Ultra-fine handmade cotton-paper grain */}
            <div
              aria-hidden="true"
              className="stationery-grain pointer-events-none absolute inset-0 z-0 opacity-[0.045]"
            />
            {/* Continuous fine antique-gold outer stationery margin hairlines */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-4 right-2.5 left-2.5 z-0 border-x border-[#B99A62]/20"
            />

            <div className="relative z-20">
              {/* 2. Family Invitation — Printed on Warm Ivory */}
              <FamilyInvite lang={lang} />

              {/* 3. Save the Date — Ornamental Antique-Gold Oval Cartouche */}
              <ScratchDateCard lang={lang} />

              {/* 4. Countdown — Connected Stationery Composition */}
              <CountdownSection lang={lang} />

              {/* Ornamental Trishul Divider: Countdown -> Celebrations */}
              <div className="px-6 py-2">
                <MahadevDivider variant="trishul" />
              </div>

              {/* 5. Celebrations — Scroll-Driven Sticky Storytelling (300svh) */}
              <EventsDeck lang={lang} />

              {/* 6. Venue — Editorial & Uncluttered */}
              <VenueSection lang={lang} />

              {/* Ornamental Rocking Damru Divider: Venue -> Wedding Album */}
              <div className="px-6 py-1">
                <MahadevDivider variant="damru" />
              </div>

              {/* 7. Photo Gallery — Royal Wedding Album */}
              <PolaroidGallery lang={lang} />
            </div>
          </div>

          {/* 8. Final Closing — Mahadev's Blessings */}
          <ClosingFooter lang={lang} />

          {/* 9. Minimal Editorial Colophon & Direct Language Route Link */}
          <SiteFooter lang={lang} />
        </main>

        {/* Royal Mahadev–Parvati Floating Music Control */}
        <FloatingDock
          lang={lang}
          visible={gateOpen}
          audioAvailable={audioAvailable}
          isPlaying={isPlaying}
          onToggleAudio={handleToggleAudio}
        />
      </div>
    </MotionConfig>
  );
}
