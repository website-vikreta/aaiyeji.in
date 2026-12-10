"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { InstagramIcon } from "@/components/site/ui";
import { reels } from "@/lib/reels";
import { instagramUrl } from "@/lib/site";
import { stepSlide } from "@/lib/step-slide";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Our Instagram reels as tall cards, sliding one at a time. Videos only play while the section is on screen. */
export function Reels() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const row = root.current?.querySelector<HTMLElement>(".reel-row");
      if (!row) return;
      const videos = [...row.querySelectorAll("video")];
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (s) => videos.forEach((v) => void (s.isActive ? v.play().catch(() => {}) : v.pause())),
      });
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => stepSlide(row, { dir: -1, pause: 2.4 }));
      return () => mm.revert();
    },
    { scope: root },
  );

  if (!reels.length) return null;

  return (
    <section ref={root} id="reels" aria-labelledby="reels-title" className="overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 text-center">
        <h2 id="reels-title" className="font-display text-4xl font-medium tracking-[-0.03em] sm:text-6xl">
          See them come alive
        </h2>
        <p className="mx-auto mt-4 max-w-md text-ink-soft">Real invites, straight from our Instagram.</p>
      </div>

      <div className="mt-12">
        <ul className="reel-row flex w-max gap-5">
          {[...reels, ...reels].map((r, i) => (
            <li key={i} aria-hidden={i >= reels.length} className="w-[17rem] shrink-0 sm:w-[19rem]">
              <a href={r.href ?? instagramUrl} target="_blank" rel="noopener" tabIndex={i >= reels.length ? -1 : undefined} className="group relative block aspect-[9/16] overflow-hidden rounded-[2.25rem] bg-plum">
                {/\.(mp4|webm|mov)$/i.test(r.src) ? (
                  <video src={r.src} poster={r.poster} muted loop playsInline preload="metadata" className="size-full object-cover" />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element -- local photo
                  <img src={r.src} alt="" loading="lazy" className="size-full object-cover" />
                )}
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum via-plum/70 to-transparent px-6 pb-7 pt-28 text-center text-white">
                  {r.quote && <span className="block font-display text-xl font-medium leading-snug tracking-[-0.01em]">&ldquo;{r.quote}&rdquo;</span>}
                  <span className={`block text-sm font-semibold ${r.quote ? "mt-3" : ""}`}>{r.title}</span>
                  {r.relation && <span className="block text-xs text-white/75">{r.relation}</span>}
                </span>
                <InstagramIcon className="absolute right-5 top-5 size-5 text-white drop-shadow transition-transform duration-300 group-hover:scale-110" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
