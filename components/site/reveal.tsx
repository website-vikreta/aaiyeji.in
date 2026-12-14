"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Wraps a section and animates its `[data-reveal]` children in as it enters the viewport.
 * Values: "up" (default) | "scale" | "left" | "right". Optional data-delay in seconds.
 */
export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const from = { up: { y: 40 }, scale: { scale: 0.94, y: 30 }, left: { x: -60 }, right: { x: 60 } } as const;
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
          const kind = (el.dataset.reveal || "up") as keyof typeof from;
          gsap.from(el, {
            ...from[kind],
            autoAlpha: 0,
            duration: 1.2,
            ease: "expo.out",
            delay: Number(el.dataset.delay ?? 0),
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
