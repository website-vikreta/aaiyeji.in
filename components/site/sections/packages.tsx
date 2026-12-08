"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { InviteCard } from "@/components/site/invite-card";
import { ButtonLink } from "@/components/site/ui";
import { packages } from "@/lib/content";
import { byId } from "@/lib/invites";
import { pick } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Overlapping, offset stack like a fanned set of service cards.
const looks = [
  { card: "bg-lilac md:mr-[18%]", tilt: -2, thumb: { id: "ivory-date", cls: "-right-4 -top-10 rotate-[8deg] md:right-[-14%]" } },
  { card: "bg-white border border-line md:mx-[9%] md:-mt-10", tilt: 1.5, thumb: null },
  { card: "bg-coral text-white md:ml-[18%] md:-mt-10", tilt: -1.5, thumb: { id: "royal-night", cls: "-left-4 -bottom-10 -rotate-[10deg] md:left-[-14%]" } },
];

export function Packages() {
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
            scrollTrigger: { trigger: card, start: "top 95%", end: "top 55%", scrub: 1 },
          });
        });
        gsap.from(".p-thumb", { rotation: 0, scale: 0.6, autoAlpha: 0, duration: 1.2, ease: "back.out(1.6)", stagger: 0.2, scrollTrigger: { trigger: root.current, start: "top 55%", once: true } });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="packages" className="mx-auto max-w-5xl overflow-x-clip px-5 py-24 sm:py-32">
      <div className="text-center">
        <h2 className="font-display text-4xl font-medium tracking-[-0.03em] sm:text-6xl">Our packages</h2>
        <p className="mx-auto mt-4 max-w-md text-ink-soft">One-time price per invitation. Final quote and any taxes are confirmed before you book.</p>
      </div>

      <div className="mt-16 space-y-5 md:space-y-0">
        {packages.map((p, i) => {
          const look = looks[i];
          const dark = i === 2;
          return (
            <article key={p.name} className={`p-card relative rounded-[1.75rem] p-7 shadow-[0_30px_60px_-40px_rgb(27_20_36/0.5)] sm:p-10 [rotate:calc(var(--tilt)*0.35)] md:[rotate:var(--tilt)] ${look.card}`} style={{ "--tilt": `${look.tilt}deg`, zIndex: i + 1 } as React.CSSProperties}>
              {look.thumb && (
                <div className={`p-thumb absolute hidden w-28 sm:block lg:w-32 ${look.thumb.cls}`}>
                  <InviteCard invite={byId(look.thumb.id)} />
                </div>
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
    </section>
  );
}
