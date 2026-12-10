"use client";

import Image from "next/image";
import { SITE_CONFIG } from "@/content/site";

export function SpotlightCouple() {
  return (
    <section
      className="relative w-full overflow-hidden bg-cinema-black px-5 py-16"
      aria-label="The Couple"
    >
      {/* Sweeping CSS conic-gradient spotlight beams */}
      <div
        aria-hidden="true"
        className="spotlight-left pointer-events-none absolute -top-16 left-6 h-[420px] w-[260px] opacity-50 blur-xl"
        style={{
          background:
            "conic-gradient(from 165deg at 50% 0%, transparent 0deg, rgba(255,200,61,0.22) 16deg, rgba(230,57,124,0.12) 28deg, transparent 42deg)",
        }}
      />
      <div
        aria-hidden="true"
        className="spotlight-right pointer-events-none absolute -top-16 right-6 h-[420px] w-[260px] opacity-50 blur-xl"
        style={{
          background:
            "conic-gradient(from 165deg at 50% 0%, transparent 0deg, rgba(230,57,124,0.18) 15deg, rgba(255,200,61,0.2) 28deg, transparent 42deg)",
        }}
      />

      <div className="relative z-10 text-center">
        <p className="font-poppins text-xs uppercase tracking-[0.28em] text-cinema-gold">
          {SITE_CONFIG.namesSection.overline}
        </p>
        <h2
          className="mt-2 font-bebas tracking-wider text-cinema-cream"
          style={{ fontSize: "clamp(2.1rem, 8vw, 2.8rem)" }}
        >
          {SITE_CONFIG.namesSection.title}
        </h2>
        <p className="mx-auto mt-2 max-w-[340px] font-playfair text-base italic text-cinema-cream/80">
          {SITE_CONFIG.namesSection.blessingQuote}
        </p>

        {/* Arched portraits */}
        <div className="mt-10 grid grid-cols-1 gap-8">
          {/* Bride */}
          <article className="flex flex-col items-center">
            <div className="relative w-full max-w-[260px] overflow-hidden rounded-t-full rounded-b-2xl border-2 border-cinema-gold/70 bg-cinema-crimson/20 p-1.5 shadow-[0_12px_36px_rgba(155,17,30,0.35)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-xl">
                <Image
                  src={SITE_CONFIG.images.bride}
                  alt={SITE_CONFIG.couple.brideFull}
                  fill
                  loading="lazy"
                  placeholder="blur"
                  sizes="(max-width: 480px) 75vw, 260px"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <h3 className="mt-4 font-bebas text-3xl tracking-wider text-cinema-cream">
              {SITE_CONFIG.couple.brideFull}
            </h3>
            <p className="mt-0.5 font-poppins text-sm text-cinema-cream/75">
              {SITE_CONFIG.couple.brideParents}
            </p>
          </article>

          {/* Connector */}
          <div className="flex items-center justify-center gap-3 py-1">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-cinema-gold" />
            <span className="font-playfair text-2xl italic text-cinema-pink">
              {SITE_CONFIG.couple.connectorWord}
            </span>
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-cinema-gold" />
          </div>

          {/* Groom */}
          <article className="flex flex-col items-center">
            <div className="relative w-full max-w-[260px] overflow-hidden rounded-t-full rounded-b-2xl border-2 border-cinema-gold/70 bg-cinema-crimson/20 p-1.5 shadow-[0_12px_36px_rgba(155,17,30,0.35)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-full rounded-b-xl">
                <Image
                  src={SITE_CONFIG.images.groom}
                  alt={SITE_CONFIG.couple.groomFull}
                  fill
                  loading="lazy"
                  placeholder="blur"
                  sizes="(max-width: 480px) 75vw, 260px"
                  className="object-cover object-top"
                />
              </div>
            </div>
            <h3 className="mt-4 font-bebas text-3xl tracking-wider text-cinema-cream">
              {SITE_CONFIG.couple.groomFull}
            </h3>
            <p className="mt-0.5 font-poppins text-sm text-cinema-cream/75">
              {SITE_CONFIG.couple.groomParents}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
