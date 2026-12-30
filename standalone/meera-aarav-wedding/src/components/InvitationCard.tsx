"use client";

import { useRef } from "react";
import { m, useScroll, useTransform } from "motion/react";
import { weddingConfig } from "@/data/wedding";
import { CornerFlourish, TextMaskReveal } from "./WatercolorReveal";
import { GoldDivider } from "./GoldDivider";

export function InvitationCard() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Gentle botanical parallax drift on sides
  const leftY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const rightY = useTransform(scrollYProgress, [0, 1], [-24, 28]);

  return (
    <section
      id="invitation-card"
      ref={sectionRef}
      className="relative overflow-hidden py-24 sm:py-32"
    >
      {/* Subtle floating side botanicals (desktop parallax) */}
      <m.img
        src={weddingConfig.assets.botanical.oliveBranch}
        alt=""
        aria-hidden="true"
        style={{ y: leftY }}
        className="pointer-events-none absolute -left-16 top-20 hidden w-56 rotate-12 opacity-60 lg:block xl:left-4 xl:w-64"
      />
      <m.img
        src={weddingConfig.assets.botanical.roseLarge}
        alt=""
        aria-hidden="true"
        style={{ y: rightY }}
        className="pointer-events-none absolute -right-14 bottom-20 hidden w-52 -rotate-12 opacity-65 lg:block xl:right-6 xl:w-60"
      />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
        <div className="stationery-frame relative overflow-hidden rounded-[28px] bg-ivory px-6 py-20 text-center sm:px-14 sm:py-24 md:px-20">
          {/* Hand-painted transparent floral corner frames */}
          <CornerFlourish
            src={weddingConfig.assets.corners.mughalOlive}
            position="top-left"
            className="w-28 opacity-90 sm:w-40 md:w-48"
          />
          <CornerFlourish
            src={weddingConfig.assets.corners.mughalOlive}
            position="top-right"
            flipX
            className="w-28 opacity-90 sm:w-40 md:w-48"
          />
          <CornerFlourish
            src={weddingConfig.assets.corners.jasmineScroll}
            position="bottom-left"
            flipY
            className="w-24 opacity-80 sm:w-36 md:w-44"
          />
          <CornerFlourish
            src={weddingConfig.assets.corners.jasmineScroll}
            position="bottom-right"
            flipX
            flipY
            className="w-24 opacity-80 sm:w-36 md:w-44"
          />

          <div className="relative z-20 mx-auto max-w-2xl">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.34em] text-sage-deep sm:text-[11px]">
              The Wedding Invitation
            </p>

            <GoldDivider variant="arch" className="py-5" />

            <TextMaskReveal>
              <p className="font-serif text-lg italic leading-relaxed text-espresso-muted sm:text-xl">
                Together with their families
              </p>
            </TextMaskReveal>

            {/* Couple & Parents typography block */}
            <div className="mt-8 grid gap-8 sm:grid-cols-[1fr_auto_1fr] sm:items-center sm:gap-5">
              <div>
                <h2 className="font-script text-5xl text-espresso sm:text-6xl">
                  {weddingConfig.couple.bride}
                </h2>
                <p className="mt-1 font-display text-[11px] uppercase tracking-[0.2em] text-espresso-muted">
                  {weddingConfig.couple.brideFull}
                </p>
                <p className="mt-2 font-serif text-sm leading-relaxed text-espresso-soft">
                  {weddingConfig.couple.brideParents}
                </p>
              </div>

              <div className="flex items-center justify-center">
                <span className="font-script text-4xl text-gold sm:text-5xl">&amp;</span>
              </div>

              <div>
                <h2 className="font-script text-5xl text-espresso sm:text-6xl">
                  {weddingConfig.couple.groom}
                </h2>
                <p className="mt-1 font-display text-[11px] uppercase tracking-[0.2em] text-espresso-muted">
                  {weddingConfig.couple.groomFull}
                </p>
                <p className="mt-2 font-serif text-sm leading-relaxed text-espresso-soft">
                  {weddingConfig.couple.groomParents}
                </p>
              </div>
            </div>

            <div className="gold-rule mx-auto my-9 max-w-xs" />

            <TextMaskReveal delay={0.1}>
              <p className="font-serif text-lg leading-[1.8] text-espresso-muted sm:text-[21px]">
                {weddingConfig.invitation.message}
              </p>
            </TextMaskReveal>

            <div className="mt-9 flex flex-col items-center gap-1.5">
              <p className="font-display text-xs uppercase tracking-[0.24em] text-espresso sm:text-[13px]">
                {weddingConfig.dates.weddingDateDisplay}
              </p>
              <p className="font-serif text-base italic text-sage-deep sm:text-lg">
                {weddingConfig.venue.name}, {weddingConfig.dates.city}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#celebrations"
                className="rounded-full border border-gold bg-espresso px-7 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-ivory transition duration-300 hover:bg-sage-deep"
              >
                View Celebrations
              </a>
              <a
                href="#rsvp"
                className="rounded-full border border-gold/60 bg-transparent px-7 py-3 font-sans text-[11px] font-medium uppercase tracking-[0.24em] text-espresso transition duration-300 hover:border-gold hover:bg-gold/10"
              >
                Kindly RSVP
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
