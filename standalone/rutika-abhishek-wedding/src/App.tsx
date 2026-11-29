import { lazy, Suspense, useEffect, useState } from 'react';
import { CurtainOpener } from './components/CurtainOpener';
import { wedding } from './data/wedding';
import { registerAudio } from './lib/music';

/** The animated site is fetched while the curtain parts, not on first paint. */
const Site = lazy(() => import('./Site'));

export default function App() {
  /** The site mounts beneath the curtain while it parts, then the curtain is removed. */
  const [opened, setOpened] = useState(false);
  const [curtain, setCurtain] = useState(true);

  useEffect(() => {
    document.body.style.overflow = curtain ? 'hidden' : '';
    if (!curtain) window.scrollTo({ top: 0, behavior: 'instant' });
    return () => {
      document.body.style.overflow = '';
    };
  }, [curtain]);

  const open = async () => {
    await import('./Site');
    setOpened(true);
  };

  return (
    <div className="maroon-pattern min-h-[100svh]">
      {wedding.audio.src && (
        <audio
          ref={(element) => {
            if (element) registerAudio(element);
          }}
          src={wedding.audio.src}
          loop
          preload="auto"
          hidden
          data-testid="wedding-audio"
        />
      )}
      {/* Mobile-first: one phone-width column on every screen size. */}
      <main className="relative mx-auto min-h-[100svh] w-full max-w-[480px] overflow-hidden bg-maroon-dark shadow-[0_0_80px_rgba(26,4,12,.6)]">
        {opened && (
          <Suspense fallback={null}>
            <Site />
          </Suspense>
        )}
        {curtain && (
          <CurtainOpener
            onOpen={open}
            onDone={() => setCurtain(false)}
            onPrepare={() => void import('./Site')}
          />
        )}
      </main>
    </div>
  );
}
