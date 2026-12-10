import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { wedding } from './config/wedding';
import { getGuestName, isLowEndDevice, prefersReducedMotion } from './lib/utils';
import { useAmbientAudio } from './hooks/useAmbientAudio';
import { useLenisGsap } from './hooks/useLenisGsap';
import Preloader from './components/Preloader';
import EnvelopeIntro from './components/EnvelopeIntro';
import CoupleScene from './components/CoupleScene';
import DateReveal from './components/DateReveal';
import EventsDeck from './components/EventsDeck';
import VenueRsvp from './components/VenueRsvp';
import Finale from './components/Finale';
import ParticleField, { type ParticleFieldHandle } from './components/ParticleField';

export type AppFx = {
  burst: (x: number, y: number, kind?: 'petal' | 'gold' | 'firework' | 'lantern') => void;
  setMode: (mode: 'day' | 'evening' | 'night') => void;
  lowEnd: boolean;
  reduced: boolean;
};

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  return 'Good evening';
}

export default function App() {
  const guest = useMemo(() => getGuestName(), []);
  const [loading, setLoading] = useState(true);
  const [opened, setOpened] = useState(false);
  const [skipped, setSkipped] = useState(false);
  const [lowEnd, setLowEnd] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [mode, setMode] = useState<'day' | 'evening' | 'night'>('day');
  const [scrollPct, setScrollPct] = useState(0);
  const greeting = useMemo(() => getGreeting(), []);
  const particleRef = useRef<ParticleFieldHandle>(null);
  const audio = useAmbientAudio();

  useEffect(() => {
    setLowEnd(isLowEndDevice());
    setReduced(prefersReducedMotion());
  }, []);

  useLenisGsap(opened && !reduced && !skipped);

  // Day -> evening -> night as the guest scrolls + progress.
  useEffect(() => {
    if (!opened) return;
    const update = () => {
      const finale = document.getElementById('scene-finale');
      const events = document.getElementById('scene-events');
      const y = window.scrollY + window.innerHeight * 0.55;
      const top = (el: HTMLElement | null) => (el ? el.getBoundingClientRect().top + window.scrollY : Infinity);
      if (y >= top(finale)) setMode('night');
      else if (y >= top(events)) setMode('evening');
      else setMode('day');
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setScrollPct(max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, [opened]);

  useEffect(() => {
    // Preload key images then dismiss preloader.
    const urls = [
      wedding.images.palaceHero,
      wedding.images.palaceDoors,
      wedding.images.nightSky,
      wedding.images.maroonPattern,
      wedding.images.heroArch,
      wedding.events[0].image,
      wedding.events[1].image,
    ];
    let cancelled = false;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const load = (src: string) => new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = src;
      // Images already cached may not fire in some cases
      if (img.complete) resolve();
    });
    Promise.race([
      Promise.all([wait(1800), ...urls.map(load)]),
      wait(4200),
    ]).then(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  const burst = useCallback((x: number, y: number, kind: 'petal' | 'gold' | 'firework' | 'lantern' = 'petal') => {
    particleRef.current?.burst(x, y, kind);
  }, []);

  const handleOpen = useCallback(() => {
    // Music starts only after this touch (prime called inside envelope on hold)
    audio.prime();
    setOpened(true);
    setMode('day');
    window.setTimeout(() => {
      document.getElementById('scene-couple')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }, reduced || skipped ? 50 : 900);
  }, [audio, reduced, skipped]);

  const skipAnimation = useCallback(() => {
    setSkipped(true);
    setLoading(false);
    setOpened(true);
    audio.prime();
    window.setTimeout(() => {
      document.getElementById('scene-couple')?.scrollIntoView({ behavior: 'auto', block: 'start' });
    }, 50);
  }, [audio]);

  const fx: AppFx = { burst, setMode, lowEnd, reduced: reduced || skipped };

  return (
    <div className={`app ${opened ? 'app-opened' : 'app-sealed'}`} data-mode={mode}>
      <Preloader show={loading} />
      {opened && <div className="scroll-progress" aria-hidden="true"><span style={{ width: `${scrollPct}%` }} /></div>}

      <div className="top-controls" aria-label="Controls">
        <button
          className="icon-btn"
          onClick={() => { if (!audio.ready) audio.prime(); else audio.toggle(); }}
          aria-pressed={audio.enabled}
          aria-label={audio.enabled ? wedding.copy.musicOn : wedding.copy.musicOff}
          title={audio.enabled ? wedding.copy.musicOn : wedding.copy.musicOff}
        >
          <span aria-hidden="true" style={{ fontSize: 18, lineHeight: 1 }}>{audio.enabled ? '♫' : '♪'}</span>
          <span>{audio.enabled ? wedding.copy.musicOn : wedding.copy.musicOff}</span>
        </button>
      </div>

      {!opened && !loading && (
        <button className="skip-btn" onClick={skipAnimation}>
          {wedding.copy.skip}
        </button>
      )}

      <ParticleField ref={particleRef} mode={mode} lowEnd={lowEnd} reduced={reduced || skipped} />

      <EnvelopeIntro
        guest={guest}
        greeting={greeting}
        visible={!loading}
        opened={opened}
        onPrime={audio.prime}
        onOpen={handleOpen}
        reduced={reduced || skipped}
      />

      <main className={`main-content ${opened ? 'revealed' : ''}`} aria-hidden={!opened}>
        <CoupleScene fx={fx} />
        <DateReveal fx={fx} />
        <EventsDeck fx={fx} />
        <VenueRsvp fx={fx} guest={guest} />
        <Finale fx={fx} guest={guest} />
      </main>
    </div>
  );
}
