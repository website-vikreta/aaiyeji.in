"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import { journalData } from "@/data/wedding";

interface MagazineCoverProps {
  opened: boolean;
  onOpen: () => void;
}

/**
 * Interactive Physical Art-Magazine Cover:
 * - Full-screen illustrated Rajput palace cover with oversized asymmetrical typography.
 * - Independent gouache paper-cutout stickers (sun, bird, lotus, paisley) enter with motion.
 * - Tapping "Open the Invitation" turns the cover away like a heavy cotton-rag magazine page.
 */
export function MagazineCover({ opened, onOpen }: MagazineCoverProps) {
  const coverRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const [turning, setTurning] = useState(false);

  useEffect(() => {
    document.body.style.overflow = opened ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [opened]);

  useEffect(() => {
    if (!opened && sheetRef.current) {
      setTurning(false);
      gsap.set(sheetRef.current, { xPercent: 0, rotateY: 0, opacity: 1 });
      gsap.fromTo(
        ".cover-sticker",
        { scale: 0.78, y: 20, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: "back.out(1.4)" }
      );
      gsap.fromTo(
        ".cover-line",
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.12, ease: "power3.out", delay: 0.15 }
      );
    }
  }, [opened]);

  const handleTurnPage = () => {
    if (turning || opened) return;
    setTurning(true);

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isDesktop = typeof window !== "undefined" && window.innerWidth >= 768;

    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = "";
        onOpen();
      },
    });

    if (prefersReduced) {
      tl.to(coverRef.current, { opacity: 0, duration: 0.35 });
      return;
    }

    // Physical page-turn swing hinged at left spine
    tl.to(".cover-sticker", {
      y: -18,
      scale: 0.92,
      opacity: 0,
      duration: 0.35,
      stagger: 0.04,
      ease: "power2.in",
    }).to(
      sheetRef.current,
      isDesktop
        ? {
            rotateY: -92,
            xPercent: -12,
            opacity: 0.25,
            duration: 1.05,
            ease: "power3.inOut",
          }
        : {
            xPercent: -104,
            opacity: 0.4,
            duration: 0.85,
            ease: "power3.inOut",
          },
      "-=0.1"
    );
  };

  if (opened) return null;

  return (
    <div
      ref={coverRef}
      role="dialog"
      aria-modal="true"
      aria-label="Open The Wedding Journal cover"
      className="fixed inset-0 z-[100] overflow-hidden bg-cobalt/90"
      style={{ perspective: "1800px" }}
    >
      {/* Thick cotton-rag magazine cover leaf hinged from left */}
      <div
        ref={sheetRef}
        className="relative flex h-full w-full origin-left flex-col justify-between overflow-hidden bg-cream p-5 shadow-[24px_0_70px_rgba(0,0,0,0.4)] will-change-transform sm:p-8 md:p-10"
      >
        {/* Full-bleed illustrated Rajput palace cover art */}
        <img
          src={journalData.assets.coverPalace}
          alt="Hand-painted Indian palace courtyard illustration with peacock, lake chhatris, and bougainvillea"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[28%_center] sm:object-center"
        />
        {/* Soft editorial cream wash behind right-aligned title block */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_76%_48%,rgba(245,235,221,0.86)_0%,rgba(245,235,221,0.55)_52%,rgba(245,235,221,0.0)_84%)] sm:bg-[radial-gradient(ellipse_48%_52%_at_78%_50%,rgba(245,235,221,0.88)_0%,rgba(245,235,221,0.56)_50%,rgba(245,235,221,0.0)_82%)]"
        />

        {/* Independent gouache paper-cutout stickers */}
        <img
          src={journalData.assets.cutouts.sun}
          alt=""
          aria-hidden="true"
          className="cover-sticker cutout-shadow pointer-events-none absolute right-6 top-20 hidden w-24 animate-sun-turn sm:block md:right-12 md:top-24 md:w-28"
        />
        <img
          src={journalData.assets.cutouts.birdBlue}
          alt=""
          aria-hidden="true"
          className="cover-sticker cutout-shadow pointer-events-none absolute left-[24%] top-20 hidden w-20 animate-glide-bird md:block lg:w-24"
        />
        <img
          src={journalData.assets.cutouts.paisley}
          alt=""
          aria-hidden="true"
          className="cover-sticker cutout-shadow pointer-events-none absolute bottom-20 left-8 hidden w-16 -rotate-6 animate-bob-gentle sm:block md:w-20"
        />

        {/* Magazine Masthead Top Bar */}
        <div className="relative z-10 -mx-5 -mt-5 flex items-start justify-between gap-4 border-b-2 border-ink bg-cream/90 px-5 pb-3 pt-4 backdrop-blur-[2px] sm:-mx-8 sm:-mt-8 sm:px-8 sm:pb-3.5 sm:pt-5 md:-mx-10 md:-mt-10 md:px-10 md:pt-6">
          <div className="min-w-0">
            <p className="font-sans text-[10px] font-bold uppercase tracking-[0.24em] text-cobalt sm:text-xs sm:tracking-[0.26em]">
              {journalData.issue}
            </p>
            <h1 className="font-serif text-lg font-bold leading-tight tracking-tight text-ink sm:text-3xl md:text-4xl">
              {journalData.publication}
            </h1>
          </div>
          <div className="shrink-0 text-right">
            <p className="whitespace-nowrap font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta sm:text-xs sm:tracking-[0.24em]">
              {journalData.dates.shortDate}
            </p>
            <p className="whitespace-nowrap font-script text-lg leading-tight text-forest sm:text-2xl">
              Udaipur, IN
            </p>
          </div>
        </div>

        {/* Center Asymmetrical Editorial Cover Title */}
        <div className="relative z-10 my-auto ml-auto max-w-xl py-4 text-right sm:mr-4 md:mr-10">
          <p className="cover-line font-script text-2xl text-cobalt sm:text-3xl md:text-4xl">
            special edition:
          </p>
          <div className="cover-line mt-1 leading-[0.98]">
            <span className="block font-serif text-[66px] font-semibold tracking-tight text-ink sm:text-[94px] md:text-[116px]">
              {journalData.couple.bride}
            </span>
            <span className="block pr-1 font-serif text-[52px] font-light italic text-terracotta sm:text-[78px] md:text-[96px]">
              &amp; {journalData.couple.groom}
            </span>
          </div>
          <p className="cover-line ml-auto mt-5 max-w-xs rounded-md bg-cream/85 px-3 py-2 font-sans text-xs font-medium leading-relaxed text-ink/90 sm:text-sm">
            {journalData.cover.tagline}
          </p>

          <div className="cover-line mt-7 flex justify-end">
            <button
              type="button"
              onClick={handleTurnPage}
              disabled={turning}
              className="group inline-flex items-center gap-3 rounded-full border-2 border-ink bg-cobalt px-7 py-3.5 font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-cream shadow-[5px_5px_0px_#231E1A] transition duration-300 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-terracotta hover:shadow-[7px_7px_0px_#231E1A] focus:outline-none focus-visible:ring-2 focus-visible:ring-cobalt focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              <span>{journalData.cover.cta}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>

        {/* Bottom Magazine Caption Strip */}
        <div className="relative z-10 -mx-5 -mb-5 flex items-center justify-between gap-4 border-t border-ink/35 bg-cream/90 px-5 pb-4 pt-3 backdrop-blur-[2px] sm:-mx-8 sm:-mb-8 sm:px-8 sm:pb-5 md:-mx-10 md:-mb-10 md:px-10">
          <p className="max-w-[205px] font-sans text-[10px] font-bold uppercase leading-snug tracking-[0.16em] text-ink sm:max-w-none sm:tracking-[0.18em]">
            Featuring: Haldi · Mehendi · Sangeet · Pheras
          </p>
          <button
            type="button"
            onClick={handleTurnPage}
            className="shrink-0 whitespace-nowrap font-script text-xl text-terracotta transition hover:text-cobalt sm:text-2xl"
          >
            {journalData.cover.stampNote}
          </button>
        </div>

        {/* Decorative paper spine shadow on left edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-4 bg-gradient-to-r from-ink/20 to-transparent"
        />
      </div>
    </div>
  );
}
