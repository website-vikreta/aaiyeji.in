'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import heroImg from '@/../public/images/hero.webp';
import StarfieldCanvas from '@/components/StarfieldCanvas';
import MoonProgressIndicator from '@/components/MoonProgressIndicator';
import MoonRiseSplash from '@/components/MoonRiseSplash';
import MidnightHero from '@/components/MidnightHero';
import CoupleArchPortraits from '@/components/CoupleArchPortraits';
import HeartConstellation from '@/components/HeartConstellation';
import MidnightEvents from '@/components/MidnightEvents';
import DetailsGallery from '@/components/DetailsGallery';
import MidnightVenue from '@/components/MidnightVenue';
import WhatsAppRsvp from '@/components/WhatsAppRsvp';
import MidnightFooter from '@/components/MidnightFooter';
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
    <div className="relative min-h-[100svh] w-full bg-[#0B1437]">
      {/* Desktop-only blurred hero side backdrop */}
      <div className="hidden sm:block fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <Image
          src={heroImg}
          alt=""
          fill
          sizes="100vw"
          className="object-cover blur-xl scale-110 opacity-25"
        />
        <div className="absolute inset-0 bg-[#0B1437]/70" />
      </div>

      {/* Global Fixed Starfield behind phone column and side backdrop */}
      <StarfieldCanvas />

      {!splashRemoved && (
        <MoonRiseSplash
          onOpenStart={() => setMusicStarted(true)}
          onOpened={() => {
            setSplashRemoved(true);
            requestAnimationFrame(() => ScrollTrigger.refresh());
          }}
        />
      )}

      <MoonProgressIndicator />
      <FloatingMusic triggerStart={musicStarted} />

      {/* Phone-first single column (max 480px centered) */}
      <main className="relative z-10 w-full max-w-[480px] mx-auto bg-transparent sm:shadow-[0_0_80px_rgba(0,0,0,0.75)] sm:border-x sm:border-[#C9D1E6]/20 overflow-hidden">
        <MidnightHero />
        <CoupleArchPortraits />
        <HeartConstellation />
        <MidnightEvents />
        <DetailsGallery />
        <MidnightVenue />
        <WhatsAppRsvp />
        <MidnightFooter />
      </main>
    </div>
  );
}
