"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Heart } from "lucide-react";
import { DesignGrid } from "@/components/site/design-grid";
import { heroDemos } from "@/lib/demos";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function Designs({ initialFilter }: { initialFilter?: string } = {}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".d-head > *", { y: 30, autoAlpha: 0, duration: 1.1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="designs" className="bg-white py-16 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="d-head mb-8 flex sm:mb-12 flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-display text-4xl font-medium leading-[1.05] tracking-[-0.03em] sm:text-6xl">
            Find your{" "}
            <span className="inline-grid size-[0.85em] -rotate-6 place-items-center rounded-[0.22em] bg-coral align-[-0.08em] text-white">
              <Heart className="size-[0.5em] fill-current" aria-hidden="true" />
            </span>
            <br />
            perfect invite
          </h2>
          <p className="max-w-sm text-ink-soft">Every design below is a live invitation you can open right now, on your laptop or your phone. Pick one and we&apos;ll make it yours.</p>
        </div>
        <DesignGrid limit={initialFilter ? 6 : heroDemos.length} initialFilter={initialFilter} showFilters={false} />
      </div>
    </section>
  );
}
