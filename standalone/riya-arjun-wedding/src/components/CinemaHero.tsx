"use client";

import Image from "next/image";
import { SITE_CONFIG } from "@/content/site";

const PETALS = [
  { left: "6%", delay: "0s", duration: "8.5s", size: 12 },
  { left: "16%", delay: "2.1s", duration: "10s", size: 10 },
  { left: "28%", delay: "0.9s", duration: "9.2s", size: 13 },
  { left: "39%", delay: "3.4s", duration: "11s", size: 11 },
  { left: "51%", delay: "1.4s", duration: "8.8s", size: 14 },
  { left: "63%", delay: "4.0s", duration: "9.8s", size: 10 },
  { left: "74%", delay: "0.5s", duration: "10.6s", size: 12 },
  { left: "83%", delay: "2.8s", duration: "9.4s", size: 11 },
  { left: "91%", delay: "1.8s", duration: "11.2s", size: 13 },
  { left: "46%", delay: "5.0s", duration: "9.6s", size: 10 },
];

export function CinemaHero() {
  return (
    <section
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-cinema-black px-5 pb-12 pt-[max(2.5rem,env(safe-area-inset-top))]"
      aria-label="Wedding Invitation Hero"
    >
      {/* Background cinema marquee photo */}
      <div className="absolute inset-0">
        <Image
          src={SITE_CONFIG.images.hero}
          alt={`${SITE_CONFIG.couple.displayNames} retro cinema entrance`}
          fill
          priority
          placeholder="blur"
          sizes="(max-width: 480px) 100vw, 480px"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-cinema-black/80 via-cinema-black/45 to-cinema-black"
        />
      </div>

      {/* Subtle film grain */}
      <div aria-hidden="true" className="film-grain pointer-events-none absolute inset-0" />

      {/* 10 falling rose petals */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {PETALS.map((petal, idx) => (
          <svg
            key={idx}
            viewBox="0 0 24 24"
            width={petal.size}
            height={petal.size}
            className="rose-petal absolute -top-6 text-cinema-crimson/85"
            style={{
              left: petal.left,
              animationDelay: petal.delay,
              animationDuration: petal.duration,
            }}
          >
            <path
              fill="currentColor"
              d="M12 2C8 5 4 9.5 5.5 14.5C7 19.5 12 22 12 22C12 22 17 19.5 18.5 14.5C20 9.5 16 5 12 2Z"
            />
          </svg>
        ))}
      </div>

      {/* Top cinema header badge */}
      <div className="relative z-10 text-center">
        <span className="inline-block rounded-full border border-cinema-gold/50 bg-cinema-black/70 px-4 py-1.5 font-poppins text-[11px] font-medium uppercase tracking-[0.28em] text-cinema-gold backdrop-blur-sm">
          {SITE_CONFIG.couple.heroOverline} · {SITE_CONFIG.wedding.city}
        </span>
      </div>

      {/* Center bulb-lit marquee frame */}
      <div className="relative z-10 my-auto py-8">
        <div className="relative rounded-2xl border-2 border-cinema-gold bg-cinema-black/80 p-3 shadow-[0_0_40px_rgba(255,200,61,0.28)] backdrop-blur-sm">
          {/* Top row chasing bulbs */}
          <div aria-hidden="true" className="mb-2 flex justify-between px-1">
            {Array.from({ length: 14 }).map((_, i) => (
              <span
                key={`t-${i}`}
                className={`h-2 w-2 rounded-full bg-cinema-gold ${
                  i % 2 === 0 ? "bulb-even" : "bulb-odd"
                }`}
              />
            ))}
          </div>

          {/* Inner marquee board */}
          <div className="rounded-xl border border-cinema-gold/40 bg-gradient-to-b from-cinema-crimson/30 via-cinema-black/90 to-cinema-black px-4 py-7 text-center">
            <p className="font-playfair text-sm italic tracking-wide text-cinema-pink">
              {SITE_CONFIG.couple.subTagline}
            </p>
            <h1
              className="mt-2 font-bebas leading-[0.95] tracking-[0.06em] text-cinema-cream drop-shadow-[0_2px_12px_rgba(255,200,61,0.35)]"
              style={{ fontSize: "clamp(2.85rem, 13vw, 4.4rem)" }}
            >
              {SITE_CONFIG.couple.displayNames}
            </h1>
            <div className="mx-auto my-3 h-px w-24 bg-gradient-to-r from-transparent via-cinema-gold to-transparent" />
            <p className="font-poppins text-sm font-medium tracking-[0.18em] text-cinema-gold uppercase">
              {SITE_CONFIG.wedding.dateDisplay}
            </p>
            <p className="mt-2 font-playfair text-base italic text-cinema-cream/90">
              “{SITE_CONFIG.couple.heroTagline}”
            </p>
          </div>

          {/* Bottom row chasing bulbs */}
          <div aria-hidden="true" className="mt-2 flex justify-between px-1">
            {Array.from({ length: 14 }).map((_, i) => (
              <span
                key={`b-${i}`}
                className={`h-2 w-2 rounded-full bg-cinema-gold ${
                  i % 2 === 0 ? "bulb-odd" : "bulb-even"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom scroll cue */}
      <div className="relative z-10 flex flex-col items-center gap-1.5 text-center">
        <span className="font-poppins text-[11px] uppercase tracking-[0.26em] text-cinema-cream/75">
          Scroll for Showtimes
        </span>
        <span
          aria-hidden="true"
          className="h-6 w-[1.5px] bg-gradient-to-b from-cinema-gold to-transparent"
        />
      </div>
    </section>
  );
}
