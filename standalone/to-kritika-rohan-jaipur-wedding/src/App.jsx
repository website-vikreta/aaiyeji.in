import React, { useEffect, useState } from 'react';
import JaipurWindowScene from './scenes/JaipurWindowScene';
import NewspaperScene from './scenes/NewspaperScene';
import VintageTvScene from './scenes/VintageTvScene';
import CelebrationsGalleryScene from './scenes/CelebrationsGalleryScene';
import RajasthaniArchScene from './scenes/RajasthaniArchScene';
import LilyPondScene from './scenes/LilyPondScene';

export default function App() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <main>
        <JaipurWindowScene reducedMotion={reducedMotion} />
        <NewspaperScene reducedMotion={reducedMotion} />
        <VintageTvScene reducedMotion={reducedMotion} />
        <CelebrationsGalleryScene reducedMotion={reducedMotion} />
        <RajasthaniArchScene reducedMotion={reducedMotion} />
      </main>
      <LilyPondScene reducedMotion={reducedMotion} />
    </div>
  );
}
