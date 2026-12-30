"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface CinemaTitleRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function CinemaTitleReveal({ children, className, delay = 0 }: CinemaTitleRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const inner = ref.current?.querySelector(".cinema-inner");
      if (!inner) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          inner,
          { yPercent: 60, opacity: 0, letterSpacing: "0.08em" },
          {
            yPercent: 0,
            opacity: 1,
            letterSpacing: "inherit",
            duration: 1.15,
            delay,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ref.current,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(inner, { yPercent: 0, opacity: 1 });
      });

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={cn("overflow-hidden pb-1", className)}>
      <div className="cinema-inner will-change-transform">{children}</div>
    </div>
  );
}
