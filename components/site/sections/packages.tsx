"use client";

import { useRef } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Star } from "lucide-react";
import { ButtonLink } from "@/components/site/ui";
import { packages } from "@/lib/content";
import { pick } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Overlapping, offset stack like a fanned set of service cards.
const looks = [
  { card: "bg-lilac md:mr-[18%]", tilt: -2 },
  { card: "bg-white border border-line md:mx-[9%] md:-mt-10", tilt: 1.5 },
  { card: "bg-coral text-white md:ml-[18%] md:-mt-10", tilt: -1.5 },
];

export function Packages({ showPricingLink = true }: { showPricingLink?: boolean } = {}) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.utils.toArray<HTMLElement>(".p-card").forEach((card, i) => {
          gsap.from(card, {
            y: 120,
            x: i === 1 ? 0 : i === 0 ? -60 : 60,
            rotation: looks[i].tilt * 4,
            autoAlpha: 0,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: "top 95%",
              end: "top 55%",
              scrub: 0.5,
              // Plays once: when a card has fully landed it stays put, even when scrolling back up.
              once: true,
            },
          });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="pricing" className="mx-auto max-w-5xl overflow-x-clip px-5 py-16 sm:py-32">
      {/* Old links to /#packages still land here. */}
      <span id="packages" aria-hidden="true" />
      <div className="text-center">
        <h2 className="font-display text-4xl font-medium tracking-[-0.03em] sm:text-6xl">Our packages</h2>
        <p className="mx-auto mt-4 max-w-md text-ink-soft">One-time price per invitation. Final quote and any taxes are confirmed before you book.</p>
      </div>

      <div className="mt-12 space-y-6 md:space-y-0">
        {packages.map((p, i) => {
          const look = looks[i];
          const dark = i === 2;
          return (
            <article key={p.name} className={`p-card relative rounded-[1.75rem] p-7 shadow-[0_30px_60px_-40px_rgb(27_20_36/0.5)] sm:p-10 [rotate:calc(var(--tilt)*0.35)] md:[rotate:var(--tilt)] ${look.card}`} style={{ "--tilt": `${look.tilt}deg`, zIndex: i + 1 } as React.CSSProperties}>
              {p.featured && (
                <span className="absolute -top-3 left-7 inline-flex items-center gap-1.5 rounded-full bg-coral px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-white shadow-[0_10px_24px_-10px_rgb(110_15_26/0.7)] sm:left-10">
                  <Star className="size-3 fill-current" aria-hidden="true" /> Recommended
                </span>
              )}
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="font-display text-3xl font-medium tracking-[-0.02em] sm:text-4xl">
                  <span className={dark ? "text-white/60" : "text-ink-soft"}>0{i + 1}</span> {p.name}
                </h3>
                <p className="font-display text-3xl font-semibold sm:text-4xl">{p.price}</p>
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-[1fr_1.1fr]">
                <div>
                  <p className={`max-w-xs text-[15px] leading-relaxed ${dark ? "text-white/85" : "text-ink-soft"}`}>{p.tagline}</p>
                  <ButtonLink href="#enquire" onClick={() => pick("package", p.name)} variant={dark ? "light" : "dark"} className="mt-6">
                    Choose {p.name}
                  </ButtonLink>
                </div>
                <ul className={`space-y-1.5 text-sm ${dark ? "text-white/90" : ""}`}>
                  {p.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>

      {showPricingLink && (
        <div className="mt-10 text-center">
          <Link href="/pricing" className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink underline decoration-line underline-offset-4 transition-colors hover:text-coral hover:decoration-coral">
            Compare packages, add-ons &amp; pricing FAQs <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </section>
  );
}
