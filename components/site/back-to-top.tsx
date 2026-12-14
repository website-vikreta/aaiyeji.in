"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { scrollToTop } from "@/components/site/smooth-scroll";

const R = 21;
const C = 2 * Math.PI * R;

/** Floating "back to top" whose ring fills with how much of the page has been read. */
export function BackToTop() {
  const ring = useRef<SVGCircleElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const p = max > 0 ? Math.min(1, scrollY / max) : 0;
      ring.current?.style.setProperty("stroke-dashoffset", String(C * (1 - p)));
      setShown(scrollY > innerHeight * 0.6);
    };
    const onScroll = () => (raf ||= requestAnimationFrame(update));
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      tabIndex={shown ? 0 : -1}
      className={`group fixed bottom-4 right-4 z-40 grid size-10 sm:size-11 place-items-center rounded-full bg-white/90 text-coral shadow-[0_16px_36px_-14px_rgb(59_26_40/0.55)] backdrop-blur transition-[opacity,transform,scale] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105 active:scale-95 sm:bottom-8 sm:right-8 ${shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90" aria-hidden="true">
        <circle cx="24" cy="24" r={R} fill="none" stroke="var(--color-line)" strokeWidth="2.5" />
        <circle ref={ring} cx="24" cy="24" r={R} fill="none" stroke="var(--color-coral)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C} />
      </svg>
      <ArrowUp className="relative size-4 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true" />
    </button>
  );
}
