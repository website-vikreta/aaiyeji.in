import { lazy, Suspense, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { PortalDestinationId } from './config/weddingConfig';
import { useDeviceCapabilities } from './hooks/useDeviceCapabilities';
import { CinematicLoader } from './components/ui/CinematicLoader';
import { MetaverseHUD } from './components/ui/MetaverseHUD';
import { WebXRModal } from './components/ui/WebXRModal';
import { Accessible2DFallback } from './components/ui/Accessible2DFallback';

// Lazy-load heavy 3D scenes so initial portal & hub load fast
const PortalEntryScene = lazy(() =>
  import('./components/scenes/PortalEntryScene').then((m) => ({ default: m.PortalEntryScene }))
);
const MetaverseHubScene = lazy(() =>
  import('./components/scenes/MetaverseHubScene').then((m) => ({ default: m.MetaverseHubScene }))
);
const TwoUniversesScene = lazy(() =>
  import('./components/scenes/TwoUniversesScene').then((m) => ({ default: m.TwoUniversesScene }))
);
const LoveStoryScene = lazy(() =>
  import('./components/scenes/LoveStoryScene').then((m) => ({ default: m.LoveStoryScene }))
);
const WeddingPalaceScene = lazy(() =>
  import('./components/scenes/WeddingPalaceScene').then((m) => ({ default: m.WeddingPalaceScene }))
);
const CelebrationWorldsScene = lazy(() =>
  import('./components/scenes/CelebrationWorldsScene').then((m) => ({
    default: m.CelebrationWorldsScene,
  }))
);
const HolographicObjectsScene = lazy(() =>
  import('./components/scenes/HolographicObjectsScene').then((m) => ({
    default: m.HolographicObjectsScene,
  }))
);
const RsvpGuestbookScene = lazy(() =>
  import('./components/scenes/RsvpGuestbookScene').then((m) => ({
    default: m.RsvpGuestbookScene,
  }))
);

function SceneFallback() {
  return (
    <div className="flex h-screen w-full items-center justify-center bg-[#12060b]">
      <div className="text-center">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[#e5c17b]/30 border-t-[#e5c17b]" />
        <p className="font-tech mt-3 text-xs tracking-[0.25em] text-[#f3dfd3]/75 uppercase">
          Preparing Royal Dimension...
        </p>
      </div>
    </div>
  );
}

export function App() {
  const capabilities = useDeviceCapabilities();
  const [loadingDone, setLoadingDone] = useState(false);
  const [loadProgress, setLoadProgress] = useState(15);
  const [currentScene, setCurrentScene] = useState<PortalDestinationId>('entry');
  const [is2DFallback, setIs2DFallback] = useState(false);
  const [vrModalOpen, setVrModalOpen] = useState(false);

  useEffect(() => {
    if (loadingDone) return;
    const interval = window.setInterval(() => {
      setLoadProgress((p) => {
        if (p >= 100) {
          window.clearInterval(interval);
          setTimeout(() => setLoadingDone(true), 220);
          return 100;
        }
        return p + 17;
      });
    }, 110);
    return () => window.clearInterval(interval);
  }, [loadingDone]);

  // Automatically enable 2D fallback if WebGL is unavailable
  useEffect(() => {
    if (!capabilities.webglSupported) {
      setIs2DFallback(true);
    }
  }, [capabilities.webglSupported]);

  const navigateTo = (dest: PortalDestinationId) => {
    setIs2DFallback(false);
    setCurrentScene(dest);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen w-full bg-[#12060b] text-[#fdf6eb]">
      <AnimatePresence>
        {!loadingDone && (
          <CinematicLoader progress={loadProgress} onSkip={() => setLoadingDone(true)} />
        )}
      </AnimatePresence>

      <MetaverseHUD
        currentScene={currentScene}
        onNavigate={navigateTo}
        is2DFallback={is2DFallback}
        onToggle2DFallback={() => setIs2DFallback((v) => !v)}
        capabilities={capabilities}
        onOpenVRModal={() => setVrModalOpen(true)}
      />

      <WebXRModal
        open={vrModalOpen}
        onClose={() => setVrModalOpen(false)}
        capabilities={capabilities}
        onGoToPalace={navigateTo}
      />

      {is2DFallback ? (
        <Accessible2DFallback
          onReturnTo3D={() => setIs2DFallback(false)}
          onJumpToSection={navigateTo}
        />
      ) : (
        <Suspense fallback={<SceneFallback />}>
          {currentScene === 'entry' && (
            <PortalEntryScene
              isMobile={capabilities.isMobile}
              onEnterMetaverse={() => navigateTo('hub')}
              onOpen2D={() => setIs2DFallback(true)}
            />
          )}
          {currentScene === 'hub' && (
            <MetaverseHubScene
              isMobile={capabilities.isMobile}
              onSelectPortal={navigateTo}
            />
          )}
          {currentScene === 'universes' && (
            <TwoUniversesScene isMobile={capabilities.isMobile} />
          )}
          {currentScene === 'story' && (
            <LoveStoryScene isMobile={capabilities.isMobile} />
          )}
          {currentScene === 'destination' && (
            <WeddingPalaceScene
              isMobile={capabilities.isMobile}
              capabilities={capabilities}
            />
          )}
          {currentScene === 'celebrations' && (
            <CelebrationWorldsScene isMobile={capabilities.isMobile} />
          )}
          {currentScene === 'invitation' && (
            <HolographicObjectsScene isMobile={capabilities.isMobile} />
          )}
          {currentScene === 'rsvp' && <RsvpGuestbookScene />}
        </Suspense>
      )}
    </div>
  );
}

export default App;
