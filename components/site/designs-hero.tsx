"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { demos } from "@/lib/demos";
import { LineArt } from "@/components/site/line-art";

gsap.registerPlugin(useGSAP);

/** /designs hero: words slide up like the homepage hero, then the paragraph fades in. */
export function DesignsHero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.set(".d-anim", { visibility: "visible" });
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "expo.out" } })
          .from(".d-word", { yPercent: 110, duration: 1.3, stagger: 0.06 }, 0.1)
          .from(".d-fade", { autoAlpha: 0, y: 18, duration: 1.1 }, 0.6);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      className="relative flex items-center justify-center overflow-hidden px-5 pb-16 pt-28 text-center sm:pb-20 sm:pt-32 xl:pt-44"
    >
      <noscript>
        <style>{`.d-anim{visibility:visible!important}`}</style>
      </noscript>
      {/* Couples flank the heading on wide screens; on smaller ones the embrace sits above it. */}
      <LineArt
        src="/site/art/couple-varmala.webp"
        width={660}
        height={760}
        delay={0.5}
        className="d-anim invisible absolute bottom-10 left-[max(0.5rem,calc(50%-43rem))] hidden w-[16rem] xl:block 2xl:left-[calc(50%-47rem)] 2xl:w-[20rem]"
      />
      <LineArt
        src="/site/art/couple-embrace.webp"
        width={518}
        height={760}
        delay={0.7}
        className="d-anim invisible absolute bottom-10 right-[max(0.5rem,calc(50%-42rem))] hidden w-[13.5rem] xl:block 2xl:right-[calc(50%-46rem)] 2xl:w-[17rem]"
      />
      <div className="relative max-w-3xl">
        <LineArt
          src="/site/art/couple-embrace.webp"
          width={518}
          height={760}
          delay={0.4}
          className="d-anim invisible mx-auto mb-4 w-32 sm:w-40 xl:hidden"
        />
        <h1 className="font-display text-5xl font-medium leading-[1.02] tracking-[-0.04em] sm:text-7xl">
          {"Step inside the celebration".split(" ").map((w, i) => (
            <span
              key={i}
              className="inline-block overflow-hidden pb-[0.1em] align-top"
            >
              <span className="d-anim d-word invisible inline-block">
                {w}&nbsp;
              </span>
            </span>
          ))}
        </h1>
        <p className="d-anim d-fade invisible mx-auto mt-6 max-w-xl text-ink-soft">
          {demos.length} live invitation websites: weddings we&apos;ve made for
          real families, and the designs you can start from. Open any of them,
          tap through, and picture your own.
        </p>
      </div>
    </section>
  );
}
