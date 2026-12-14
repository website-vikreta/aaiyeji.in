import { useEffect, useState } from 'react';
import { ScrollTrigger } from './motion/gsapSetup';
import { weddingMusic } from './utils/weddingMusic';
import { CarpetWalk } from './components/CarpetWalk';
import { FarmanOpening } from './components/farman/FarmanOpening';
import { AudioToggle } from './components/NavigationUI';
import { preloadImages } from './utils/preloadImages';

export function App() {
  // Opening plays on every load; ?skipIntro=1 / ?capture=1 only for QA screenshots
  const [initialSkip] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('skipIntro') === '1' || params.get('capture') === '1';
  });

  const [hasUnlocked, setHasUnlocked] = useState(initialSkip);
  const [gateMounted, setGateMounted] = useState(!initialSkip);
  const [dissolving, setDissolving] = useState(false);
  const [musicOn, setMusicOn] = useState(false);

  // Never let the browser restore a mid-walk scroll position behind the opening
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }, []);

  // Feed .stage-h / .stage-gap (index.css): tallest viewport height seen, and the current one.
  // Only CSS variables change on URL-bar show/hide, so nothing re-measures or jumps.
  useEffect(() => {
    const root = document.documentElement.style;
    let maxH = 0;
    let lastW = window.innerWidth;
    const update = () => {
      const h = window.innerHeight;
      if (window.innerWidth !== lastW) {
        lastW = window.innerWidth; // rotation / real resize: start over
        maxH = 0;
      }
      maxH = Math.max(maxH, h);
      root.setProperty('--app-h', `${maxH}px`);
      root.setProperty('--vis-h', `${h}px`);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(preloadImages, []);

  const handleAudioStart = () => {
    const started = weddingMusic.start();
    if (started) setMusicOn(true);
  };

  /**
   * Seamless 850ms cross-dissolve from GateJourney into CarpetWalk:
   * CarpetWalk is already mounted underneath at scale(1.18) matching the gate's final frame,
   * so dissolving the gate overlay produces zero hard cut, zero luminance jump, and zero flash.
   */
  const handleUnlock = () => {
    setHasUnlocked(true);
    setDissolving(true);
    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      ScrollTrigger.refresh();
    });
    window.setTimeout(() => {
      setGateMounted(false);
      setDissolving(false);
    }, 880);
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setHasUnlocked(false);
    setDissolving(false);
    setGateMounted(true);
  };

  const handleToggleMusic = () => {
    setMusicOn(weddingMusic.toggle());
  };

  return (
    <div className="relative min-h-[100svh] w-full overflow-x-clip text-[#23140C]">
      {/* Persistent Warm Parchment Base Layer */}
      <div aria-hidden="true" className="parchment-fixed-bg" />

      {/* Music control, bottom-right (clear of the centred progress pill) */}
      {hasUnlocked && (
        <div className="fixed bottom-3 right-3 z-50 pb-[env(safe-area-inset-bottom)] sm:bottom-5 sm:right-5">
          <AudioToggle musicOn={musicOn} onToggle={handleToggleMusic} />
        </div>
      )}

      {/* FARMAN OPENING — cross-dissolves over 850ms into CarpetWalk (same blurred first frame underneath) */}
      {gateMounted && (
        <div
          className={`fixed inset-0 z-40 transition-opacity duration-[850ms] ease-in-out ${
            dissolving ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <FarmanOpening onUnlock={handleUnlock} onAudioStart={handleAudioStart} />
        </div>
      )}

      {/* THE CARPET WALK — always mounted underneath so p=0 matches gate's final frame with zero pop */}
      <main>
        <CarpetWalk onReplay={handleReplay} />
      </main>
    </div>
  );
}

export default App;
