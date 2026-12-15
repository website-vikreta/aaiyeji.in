import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { weddingConfig } from './config/weddingConfig';
import SakuraPetals from './components/SakuraPetals';
import NavigationBar from './components/NavigationBar';
import AudioController from './components/AudioController';
import Scene01Gateway from './components/Scene01Gateway';
import Scene02Reveal from './components/Scene02Reveal';
import Scene03Samurai from './components/Scene03Samurai';
import Scene04SakuraStory from './components/Scene04SakuraStory';
import Scene05Ceremonies from './components/Scene05Ceremonies';
import Scene06Venue from './components/Scene06Venue';
import Scene07Promise from './components/Scene07Promise';

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeScene, setActiveScene] = useState('gateway');

  const handleEnter = () => {
    setHasEntered(true);
    setTimeout(() => {
      const revealEl = document.getElementById('reveal');
      if (revealEl) {
        revealEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 800);
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveScene(entry.target.id);
          }
        });
      },
      { threshold: 0.25 }
    );

    weddingConfig.scenes.forEach((scene) => {
      const el = document.getElementById(scene.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-[#f7f3eb]">
        {/* High-performance GPU-promoted Sakura & Mount Fuji background */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 bg-[#0d0c0b] will-change-transform"
        >
          <img
            src="/images/sakura-fuji-landscape.webp"
            alt=""
            decoding="async"
            className="h-full w-full object-cover object-[center_32%]"
          />
          <div className="absolute inset-0 bg-[#0d0c0b]/40" />
        </div>

        <SakuraPetals count={8} />
        <NavigationBar activeScene={activeScene} hasEntered={hasEntered} />
        <AudioController />

        <main className="relative z-10">
          <Scene01Gateway hasEntered={hasEntered} onEnter={handleEnter} />
          <Scene02Reveal />
          <Scene03Samurai />
          <Scene04SakuraStory />
          <Scene05Ceremonies />
          <Scene06Venue />
          <Scene07Promise />
        </main>
      </div>
    </MotionConfig>
  );
}
