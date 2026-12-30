"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface CornerFlourishProps {
  src: string;
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
  flipX?: boolean;
  flipY?: boolean;
  sway?: boolean;
}

export function CornerFlourish({
  src,
  position,
  className,
  flipX = false,
  flipY = false,
  sway = true,
}: CornerFlourishProps) {
  const posClasses = {
    "top-left": "top-0 left-0 origin-top-left",
    "top-right": "top-0 right-0 origin-top-right",
    "bottom-left": "bottom-0 left-0 origin-bottom-left",
    "bottom-right": "bottom-0 right-0 origin-bottom-right",
  }[position];

  const transformScale = `${flipX ? "scaleX(-1)" : ""} ${flipY ? "scaleY(-1)" : ""}`.trim();

  return (
    <div
      className={cn(
        "pointer-events-none select-none absolute z-10 w-24 sm:w-36 md:w-44 lg:w-52",
        posClasses,
        className
      )}
      aria-hidden="true"
    >
      <div className={cn(sway && (position.includes("left") ? "animate-sway-gentle" : "animate-sway-reverse"))}>
        <img
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-auto w-full object-contain opacity-95"
          style={transformScale ? { transform: transformScale } : undefined}
        />
      </div>
    </div>
  );
}

interface TextMaskRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Inspired by React Bits SplitText / masked reveal pattern,
 * engineered with GSAP + useGSAP scope cleanup & reduced-motion support.
 */
export function TextMaskReveal({ children, className, delay = 0 }: TextMaskRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = wrapRef.current?.querySelector(".reveal-inner");
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          el,
          { yPercent: 108, opacity: 0.001 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.95,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(el, { yPercent: 0, opacity: 1 });
      });

      return () => mm.revert();
    },
    { scope: wrapRef }
  );

  return (
    <div ref={wrapRef} className={cn("overflow-hidden pb-1", className)}>
      <div className="reveal-inner">{children}</div>
    </div>
  );
}

interface WatercolorRevealProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  ambient?: "marigold" | "botanical" | "lantern" | "flame" | "none";
}

/**
 * Bespoke organic watercolor wash reveal using radial clip-path
 * rather than generic rectangular opacity fades.
 */
export function WatercolorReveal({
  src,
  alt,
  className,
  imgClassName,
  ambient = "none",
}: WatercolorRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const img = ref.current?.querySelector(".wc-frame");
      if (!img) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          img,
          {
            clipPath: "inset(6% 8% 12% 8% round 42% 42% 6% 6%)",
            scale: 1.045,
            y: 18,
            opacity: 0.15,
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 0% 0% 0% 0%)",
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 1.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 84%",
              once: true,
            },
          }
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(img, { clipPath: "none", scale: 1, y: 0, opacity: 1 });
      });

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={cn("relative select-none", className)}>
      <div className="wc-frame relative will-change-transform">
        {/* Subtle ambient CSS-only lighting/life matching each ceremony */}
        {ambient === "lantern" && (
          <>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[28%] top-[44%] h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-marigold/35 blur-2xl animate-lantern-pulse"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[62%] top-[48%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-light/40 blur-2xl animate-lantern-pulse [animation-delay:1.4s]"
            />
          </>
        )}
        {ambient === "flame" && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[22%] left-1/2 h-16 w-16 -translate-x-1/2 rounded-full bg-marigold/40 blur-2xl animate-flame-flicker"
          />
        )}
        {ambient === "marigold" && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-[46%] top-[36%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-marigold/20 blur-3xl animate-float-petal"
          />
        )}
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className={cn(
            "relative z-[1] h-auto w-full object-contain watercolor-blend",
            ambient === "marigold" && "origin-top animate-sway-gentle [animation-duration:10s]",
            imgClassName
          )}
        />
      </div>
    </div>
  );
}
