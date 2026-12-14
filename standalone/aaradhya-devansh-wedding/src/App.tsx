import { useEffect, useState, useCallback, useRef } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { PalaceNavigation } from './components/PalaceNavigation';
import { Experience01Awakens } from './experiences/Experience01Awakens';
import { Experience02Reveal } from './experiences/Experience02Reveal';
import { Experience03Story } from './experiences/Experience03Story';
import { Experience04Celebrations } from './experiences/Experience04Celebrations';
import { Experience05Destination } from './experiences/Experience05Destination';
import { Experience06Guest } from './experiences/Experience06Guest';
import { Experience07Finale } from './experiences/Experience07Finale';

export function App() {
  const [doorsOpened, setDoorsOpened] = useState(false);
  const [preselectedEventId, setPreselectedEventId] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Smooth inertial scrolling via Lenis (tuned for crisp low-latency feel)
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 1,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Part the palace doors on scroll down, and close them again when returning to the top
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 24) {
        setDoorsOpened(true);
      } else if (window.scrollY <= 8) {
        setDoorsOpened(false);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpToSection = useCallback((id: string) => {
    setDoorsOpened(true);
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.1 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleEnterPalace = useCallback(() => {
    if (!doorsOpened) {
      setDoorsOpened(true);
      window.setTimeout(() => {
        jumpToSection('reveal');
      }, 650);
    } else {
      jumpToSection('reveal');
    }
  }, [doorsOpened, jumpToSection]);

  const handleRsvpEvent = useCallback(
    (eventId: string) => {
      setPreselectedEventId(eventId);
      jumpToSection('guest');
    },
    [jumpToSection]
  );

  return (
    <MotionConfig reducedMotion="user">
      <PalaceNavigation doorsOpened={doorsOpened} onJumpTo={jumpToSection} />

      <main>
        <Experience01Awakens
          doorsOpened={doorsOpened}
          onEnterPalace={handleEnterPalace}
        />
        <Experience02Reveal />
        <Experience03Story />
        <Experience04Celebrations onRsvpEvent={handleRsvpEvent} />
        <Experience05Destination />
        <Experience06Guest preselectedEventId={preselectedEventId} />
      </main>

      <Experience07Finale onJumpTo={jumpToSection} />
    </MotionConfig>
  );
}

export default App;
