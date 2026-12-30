"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface GoldDividerProps {
  className?: string;
  variant?: "lotus" | "arch" | "minimal";
}

export function GoldDivider({ className, variant = "lotus" }: GoldDividerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const paths = ref.current?.querySelectorAll<SVGGeometryElement>(".draw-path");
      if (!paths || paths.length === 0) return;

      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(paths, {
          strokeDashoffset: 0,
          duration: 1.35,
          ease: "power2.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: ref.current,
            start: "top 88%",
            once: true,
          },
        });
      });

      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(paths, { strokeDashoffset: 0 });
      });

      return () => mm.revert();
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={cn("mx-auto flex w-full max-w-md items-center justify-center py-6", className)} aria-hidden="true">
      {variant === "lotus" && (
        <svg viewBox="0 0 360 44" className="h-9 w-full max-w-[340px] overflow-visible" fill="none">
          <path
            className="draw-path"
            d="M6 22 H148"
            stroke="#C69B4A"
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.72"
          />
          <path
            className="draw-path"
            d="M354 22 H212"
            stroke="#C69B4A"
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.72"
          />
          <path
            className="draw-path"
            d="M180 7 C171 16, 171 28, 180 35 C189 28, 189 16, 180 7 Z"
            stroke="#C69B4A"
            strokeWidth="1.05"
            fill="rgba(198,155,74,0.08)"
          />
          <path
            className="draw-path"
            d="M180 33 C170 28, 160 22, 158 14 C168 15, 176 22, 180 33 Z"
            stroke="#C69B4A"
            strokeWidth="0.9"
          />
          <path
            className="draw-path"
            d="M180 33 C190 28, 200 22, 202 14 C192 15, 184 22, 180 33 Z"
            stroke="#C69B4A"
            strokeWidth="0.9"
          />
          <circle cx="148" cy="22" r="2" fill="#C69B4A" opacity="0.75" />
          <circle cx="212" cy="22" r="2" fill="#C69B4A" opacity="0.75" />
        </svg>
      )}
      {variant === "arch" && (
        <svg viewBox="0 0 280 56" className="h-12 w-full max-w-[260px] overflow-visible" fill="none">
          <path
            className="draw-path"
            d="M12 48 H84 C98 48 102 36 116 32 C128 28 134 16 140 8 C146 16 152 28 164 32 C178 36 182 48 196 48 H268"
            stroke="#C69B4A"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <path
            className="draw-path"
            d="M112 48 C124 44 134 34 140 24 C146 34 156 44 168 48"
            stroke="#6B7D56"
            strokeWidth="0.8"
            strokeLinecap="round"
            opacity="0.7"
          />
          <circle cx="140" cy="40" r="2.5" fill="#C69B4A" opacity="0.8" />
        </svg>
      )}
      {variant === "minimal" && (
        <svg viewBox="0 0 240 18" className="h-4 w-56" fill="none">
          <path className="draw-path" d="M4 9 H108" stroke="#C69B4A" strokeWidth="0.85" opacity="0.65" />
          <path className="draw-path" d="M236 9 H132" stroke="#C69B4A" strokeWidth="0.85" opacity="0.65" />
          <path className="draw-path" d="M120 3 L126 9 L120 15 L114 9 Z" stroke="#C69B4A" strokeWidth="0.95" />
        </svg>
      )}
    </div>
  );
}
