'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import heroImg from '@/../public/images/hero.webp';
import TempleDoorSplash from '@/components/TempleDoorSplash';
import TempleHero from '@/components/TempleHero';
import CouplePortraits from '@/components/CouplePortraits';
import SelfDrawingKolam from '@/components/SelfDrawingKolam';
import TempleEvents from '@/components/TempleEvents';
import DetailsGallery from '@/components/DetailsGallery';
import TempleVenue from '@/components/TempleVenue';
import WhatsAppRsvp from '@/components/WhatsAppRsvp';
import TempleFooter from '@/components/TempleFooter';
import FloatingMusic from '@/components/FloatingMusic';

gsap.registerPlugin(ScrollTrigger);

export default function HomePage() {
  const [splashRemoved, setSplashRemoved] = useState(false);
  const [musicStarted, setMusicStarted] = useState(false);

  useEffect(() => {
    ScrollTrigger.config({ ignoreMobileResize: true });

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (!prefersReduced && !isTouch) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true });
      lenis.on('scroll', ScrollTrigger.update);
      tickerFn = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    const refresh = () => ScrollTrigger.refresh();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh);
    }
    window.addEventListener('orientationchange', refresh);

    return () => {
      window.removeEventListener('orientationchange', refresh);
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-[100svh] w-full bg-[#5A0F1E]">
      {/* Desktop-only themed decorative side backdrop (hidden on <= 480px) */}
      <div className="hidden sm:block fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <Image
          src={heroImg}
          alt=""
          fill
          sizes="100vw"
          className="object-cover blur-xl scale-110 opacity-30"
        />
        <div className="absolute inset-0 bg-[#3A0A14]/75 temple-kolam-border" />
      </div>

      {!splashRemoved && (
        <TempleDoorSplash
          onOpenStart={() => setMusicStarted(true)}
          onOpened={() => {
            setSplashRemoved(true);
            requestAnimationFrame(() => ScrollTrigger.refresh());
          }}
        />
      )}

      <FloatingMusic triggerStart={musicStarted} />

      {/* Phone-first single column (max 480px centered) */}
      <main className="relative z-10 w-full max-w-[480px] mx-auto bg-[#5A0F1E] sm:shadow-[0_0_80px_rgba(0,0,0,0.7)] sm:border-x sm:border-[#D4A537]/25 overflow-hidden">
        <TempleHero />
        <CouplePortraits />
        <SelfDrawingKolam />
        <TempleEvents />
        <DetailsGallery />
        <TempleVenue />
        <WhatsAppRsvp />
        <TempleFooter />
      </main>
    </div>
  );
}
