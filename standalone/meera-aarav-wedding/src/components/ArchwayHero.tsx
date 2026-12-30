"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronDown } from "lucide-react";
import { weddingConfig } from "@/data/wedding";
import { GoldDivider } from "./GoldDivider";

gsap.registerPlugin(ScrollTrigger);

interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
}

function getCountdown(): CountdownState {
  const diff = Math.max(0, new Date(weddingConfig.dates.weddingIso).getTime() - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
  };
}

export function ArchwayHero({ gateOpened }: { gateOpened: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const archRef = useRef<HTMLImageElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [countdown, setCountdown] = useState<CountdownState | null>(null);

  useEffect(() => {
    setCountdown(getCountdown());
    const id = setInterval(() => setCountdown(getCountdown()), 30000);
    return () => clearInterval(id);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Desktop scroll-controlled archway portal effect (stepping through the gate)
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          archRef.current,
          { scale: 1, yPercent: 0 },
          {
            scale: 1.24,
            yPercent: -4,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );

        gsap.fromTo(
          cardRef.current,
          { y: 0, opacity: 1 },
          {
            y: -48,
            opacity: 0.88,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });

      // Mobile lightweight parallax scale (no scroll-pinning, buttery native scroll)
      mm.add("(max-width: 767px) and (prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          archRef.current,
          { scale: 1.02 },
          {
            scale: 1.1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Subtle entrance settle once gate opens
  useGSAP(
    () => {
      if (!gateOpened || !cardRef.current) return;
      const items = cardRef.current.querySelectorAll(".hero-stagger");
      gsap.fromTo(
        items,
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    },
    { scope: sectionRef, dependencies: [gateOpened] }
  );

  return (
    <section
      id="invitation"
      ref={sectionRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-ivory"
    >
      {/* Watercolor Palace Archway Backdrop */}
      <img
        ref={archRef}
        src={weddingConfig.assets.heroArchway}
        alt="Hand-painted Rajasthani marble palace archway blooming with ivory roses and jasmine"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center will-change-transform"
        fetchPriority="high"
      />
      {/* Gentle central parchment readability halo inside the open arch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(251,246,238,0.82)_0%,rgba(251,246,238,0.52)_34%,rgba(251,246,238,0.08)_68%)]"
      />
      {/* Soft bottom seam fade into warm ivory parchment */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ivory via-ivory/75 to-transparent"
      />

      {/* Ambient delicate butterflies from botanical sheet */}
      <img
        src={weddingConfig.assets.botanical.butterflyLarge}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[14%] top-[24%] hidden w-14 animate-flutter opacity-90 sm:block md:w-16"
      />
      <img
        src={weddingConfig.assets.botanical.butterflySmall}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-[17%] top-[34%] hidden w-10 animate-flutter opacity-85 [animation-delay:2.2s] sm:block md:w-12"
      />

      {/* Center Invitation Typography inside the Archway */}
      <div
        ref={cardRef}
        className="relative z-10 mx-auto flex max-w-2xl flex-col items-center px-6 pb-12 pt-16 text-center will-change-transform sm:pb-16 sm:pt-20"
      >
        <p className="hero-stagger font-sans text-[11px] font-medium uppercase tracking-[0.34em] text-sage-deep">
          {weddingConfig.invitation.invocation}
        </p>

        <p className="hero-stagger mt-3 font-serif text-base italic text-espresso-muted sm:text-lg">
          {weddingConfig.invitation.eyebrow}
        </p>

        <h1 className="hero-stagger mt-4 flex flex-col items-center leading-[0.95] text-espresso">
          <span className="font-script text-[64px] sm:text-[88px] md:text-[104px]">
            {weddingConfig.couple.bride}
          </span>
          <span className="my-1 font-display text-sm tracking-[0.42em] text-gold-deep sm:text-base">
            &amp;
          </span>
          <span className="font-script text-[64px] sm:text-[88px] md:text-[104px]">
            {weddingConfig.couple.groom}
          </span>
        </h1>

        <div className="hero-stagger w-full">
          <GoldDivider variant="minimal" className="py-4" />
        </div>

        <p className="hero-stagger font-display text-xs uppercase tracking-[0.28em] text-espresso sm:text-sm">
          {weddingConfig.dates.displayRange}
        </p>
        <p className="hero-stagger mt-1.5 font-serif text-lg text-espresso-muted sm:text-xl">
          {weddingConfig.venue.name} · {weddingConfig.dates.city}
        </p>

        {/* Live understated brass countdown */}
        {countdown && (
          <div
            className="hero-stagger mt-7 inline-flex items-center gap-5 rounded-full border border-gold/40 bg-ivory/85 px-6 py-2.5 shadow-card backdrop-blur-sm sm:gap-7 sm:px-8"
            aria-label="Countdown to the wedding"
          >
            {[
              { value: countdown.days, label: "Days" },
              { value: countdown.hours, label: "Hours" },
              { value: countdown.minutes, label: "Mins" },
            ].map((item, idx) => (
              <div key={item.label} className="flex items-center gap-5 sm:gap-7">
                {idx > 0 && <span className="h-5 w-px bg-gold/35" aria-hidden="true" />}
                <div className="flex flex-col items-center">
                  <span className="font-display text-lg leading-none text-espresso sm:text-xl">
                    {String(item.value).padStart(2, "0")}
                  </span>
                  <span className="mt-1 font-sans text-[9px] uppercase tracking-[0.24em] text-espresso-soft">
                    {item.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        <a
          href="#invitation-card"
          className="hero-stagger mt-9 inline-flex flex-col items-center gap-1.5 font-sans text-[10px] uppercase tracking-[0.28em] text-espresso-muted transition hover:text-espresso"
        >
          <span>Scroll to explore</span>
          <ChevronDown className="h-4 w-4 animate-bounce text-gold-deep [animation-duration:2.6s]" />
        </a>
      </div>
    </section>
  );
}
