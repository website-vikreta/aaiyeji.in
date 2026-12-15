'use client';

import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Lang, THEME_PRESETS, weddingConfig } from '@/data/wedding';
import GateSection from '@/components/sections/GateSection';
import HeroSection from '@/components/sections/HeroSection';
import BlessingSection from '@/components/sections/BlessingSection';
import FamiliesSection from '@/components/sections/FamiliesSection';
import CelebrationsSection from '@/components/sections/CelebrationsSection';
import VenueSection from '@/components/sections/VenueSection';
import ClosingSection from '@/components/sections/ClosingSection';
import AudioController from '@/components/AudioController';
import LanguageToggle from '@/components/LanguageToggle';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const [lang, setLang] = useState<Lang>(weddingConfig.defaultLanguage);
  const [opened, setOpened] = useState(false);
  const [muted, setMuted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Sync theme preset tokens
  useEffect(() => {
    const preset = THEME_PRESETS[weddingConfig.theme];
    const root = document.documentElement.style;
    root.setProperty('--plum', preset.plum);
    root.setProperty('--plum-deep', preset.plumDeep);
    root.setProperty('--magenta', preset.magenta);
    root.setProperty('--gold', preset.gold);
    root.setProperty('--cream', preset.cream);
    root.setProperty('--emerald', preset.emerald);
    root.setProperty('--lavender', preset.lavender);
  }, []);

  // Read language from URL query param (?lang=en or ?lang=mr) — never localStorage
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get('lang');
    if (qLang === 'en' || qLang === 'mr') {
      setLang(qLang);
    }
  }, []);

  const handleLangChange = (next: Lang) => {
    setLang(next);
    const url = new URL(window.location.href);
    url.searchParams.set('lang', next);
    window.history.replaceState({}, '', url.toString());
  };

  // Detect reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Lock page scroll while Gate is closed; sync Lenis + GSAP ScrollTrigger on single rAF loop
  useEffect(() => {
    if (!opened) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }

    document.body.style.overflow = '';

    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
    };
  }, [opened, reducedMotion]);

  return (
    <div className="min-h-screen w-full bg-plumDeep flex justify-center">
      {/* Centered mobile-first column (max ~460px on desktop with soft plum/lavender backdrop) */}
      <div className="relative w-full max-w-[460px] min-h-screen bg-cream shadow-[0_0_80px_rgba(0,0,0,0.5)] overflow-x-hidden">
        <LanguageToggle lang={lang} onChange={handleLangChange} />
        <AudioController
          started={opened}
          muted={muted}
          onToggleMute={() => setMuted((prev) => !prev)}
        />

        <GateSection
          lang={lang}
          reducedMotion={reducedMotion}
          onOpen={() => setOpened(true)}
        />

        <main>
          <HeroSection lang={lang} opened={opened} reducedMotion={reducedMotion} />
          <BlessingSection lang={lang} reducedMotion={reducedMotion} />
          <FamiliesSection lang={lang} reducedMotion={reducedMotion} />
          <CelebrationsSection lang={lang} reducedMotion={reducedMotion} />
          <VenueSection lang={lang} reducedMotion={reducedMotion} />
        </main>

        <ClosingSection lang={lang} reducedMotion={reducedMotion} />
      </div>
    </div>
  );
}
