"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { SITE_CONFIG } from "@/content/site";
import { CurtainSplash } from "@/components/CurtainSplash";
import { CinemaHero } from "@/components/CinemaHero";
import { SpotlightCouple } from "@/components/SpotlightCouple";
import { FilmStripScroll } from "@/components/FilmStripScroll";
import { CinemaEvents } from "@/components/CinemaEvents";
import { DetailsGallery } from "@/components/DetailsGallery";
import { CinemaVenue } from "@/components/CinemaVenue";
import { TicketRsvp } from "@/components/TicketRsvp";
import { CinemaFooter } from "@/components/CinemaFooter";
import {
  FloatingMusic,
  type FloatingMusicHandle,
} from "@/components/FloatingMusic";

export default function HomePage() {
  const musicRef = useRef<FloatingMusicHandle>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        touchMultiplier: 1.5,
      });

      lenis.on("scroll", ScrollTrigger.update);

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const handleRefresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", handleRefresh);
    window.addEventListener("orientationchange", handleRefresh);

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(handleRefresh);
    }

    return () => {
      window.removeEventListener("load", handleRefresh);
      window.removeEventListener("orientationchange", handleRefresh);
      if (rafCallback) {
        gsap.ticker.remove(rafCallback);
      }
      lenis?.destroy();
    };
  }, []);

  const handleCurtainsOpen = () => {
    musicRef.current?.startWithFade();
  };

  return (
    <div className="relative min-h-[100svh] w-full bg-cinema-black text-cinema-cream">
      {/* Desktop/Tablet decorative blurred cinema backdrop on sides (>480px) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 hidden sm:block"
      >
        <Image
          src={SITE_CONFIG.images.hero}
          alt=""
          fill
          sizes="100vw"
          className="scale-110 object-cover opacity-30 blur-2xl"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cinema-black/80 via-cinema-crimson/20 to-cinema-black/95" />
      </div>

      {/* Centered mobile-first column (max-w 480px) */}
      <main className="relative mx-auto min-h-[100svh] w-full max-w-[480px] bg-cinema-black shadow-[0_0_80px_rgba(0,0,0,0.95)] sm:border-x sm:border-cinema-gold/20">
        <CurtainSplash onOpen={handleCurtainsOpen} />
        <CinemaHero />
        <SpotlightCouple />
        <FilmStripScroll />
        <CinemaEvents />
        <DetailsGallery />
        <CinemaVenue />
        <TicketRsvp />
        <CinemaFooter />
      </main>

      <FloatingMusic ref={musicRef} />
    </div>
  );
}
