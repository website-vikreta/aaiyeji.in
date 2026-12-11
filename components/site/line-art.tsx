"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Gold line illustration (gold on white, multiplied onto the ivory page).
 * A soft diagonal mask sweeps across it so it looks drawn in, then it floats gently.
 * `scroll` starts the sweep when it enters the viewport instead of after `delay`.
 */
export function LineArt({
  src,
  width,
  height,
  className = "",
  delay = 0,
  scroll = false,
}: {
  src: string;
  width: number;
  height: number;
  className?: string;
  delay?: number;
  scroll?: boolean;
}) {
  const ref = useRef<HTMLImageElement>(null);
  useGSAP(() => {
    const el = ref.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({
          delay,
          scrollTrigger: scroll
            ? { trigger: el, start: "top 80%", once: true }
            : undefined,
        })
        .fromTo(
          el,
          { "--p": "0%" },
          { "--p": "130%", duration: 2.6, ease: "power2.inOut" },
        )
        .from(el, { y: 24, duration: 2.6, ease: "expo.out" }, 0)
        .to(el, {
          y: -10,
          duration: 3.2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1,
        });
    });
    return () => mm.revert();
  });
  return (
    // eslint-disable-next-line @next/next/no-img-element -- static illustration
    <img
      ref={ref}
      src={src}
      alt=""
      width={width}
      height={height}
      loading={scroll ? "lazy" : "eager"}
      className={`pointer-events-none select-none mix-blend-multiply [--p:130%] [mask-image:linear-gradient(160deg,#000_calc(var(--p)-30%),transparent_var(--p))] ${className}`}
    />
  );
}
