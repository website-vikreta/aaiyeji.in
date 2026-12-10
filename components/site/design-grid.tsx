"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { demos, demoHref, designLabel, type Demo } from "@/lib/demos";
import { openEnquiry } from "@/lib/site";
import { Phone } from "@/components/site/ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const REAL = "Real weddings";
const filters = ["All", ...(demos.some((d) => d.kind === "client") ? [REAL] : []), ...Array.from(new Set(demos.map((d) => d.lang)))];
const matches = (d: Demo, f: string) => f === "All" || (f === REAL ? d.kind === "client" : d.lang === f);

/* eslint-disable @next/next/no-img-element -- static, pre-sized screenshots */
/** Mobile: just the phone view, big and centred. sm and up: laptop with the phone resting in front of it. */
function Devices({ d }: { d: Demo }) {
  return (
    <>
      <div className="px-[18%] pb-8 pt-14 sm:hidden">
        <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
          <Phone bg={d.bg} light={d.light}>
            <img src={`/site/demos/${d.slug}.webp`} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
          </Phone>
        </div>
      </div>
      <div className="relative hidden px-[7%] pb-[4%] pt-[7%] sm:block">
      <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
        <div className="mx-auto w-[88%] rounded-t-[0.9rem] bg-[#1d1417] p-[2.2%] pb-[3%] shadow-[0_30px_50px_-30px_rgb(59_26_40/0.7)]">
          <div className="aspect-[16/10] overflow-hidden rounded-[0.3rem] bg-black">
            <img src={`/site/demos/${d.slug}-desktop.webp`} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
          </div>
        </div>
        <div className="relative h-[0.65rem] rounded-b-[0.8rem] bg-gradient-to-b from-[#e2dcd8] to-[#a79e9b] shadow-[0_14px_20px_-12px_rgb(59_26_40/0.6)]">
          <span className="absolute left-1/2 top-0 h-[40%] w-[15%] -translate-x-1/2 rounded-b-md bg-[#958c89]" />
        </div>
      </div>
      <div className="absolute bottom-[3%] right-[5%] w-[21%] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-3 group-hover:-rotate-3">
        <Phone bg={d.bg} light={d.light}>
          <img src={`/site/demos/${d.slug}.webp`} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
        </Phone>
      </div>
    </div>
    </>
  );
}
/* eslint-enable @next/next/no-img-element */

/** Filter chips + design cards. With `limit`, shows that many and links to the full /demo page. */
export function DesignGrid({ limit }: { limit?: number }) {
  const root = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("All");
  const all = demos.filter((d) => matches(d, filter));
  const list = limit ? all.slice(0, limit) : all;

  // Cards (re)enter whenever the filter changes; only ones not yet seen animate.
  useGSAP(
    () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const cards = gsap.utils.toArray<HTMLElement>(".d-card:not([data-in])");
      gsap.set(cards, { autoAlpha: 0, y: 60 });
      ScrollTrigger.batch(cards, {
        start: "top 92%",
        once: true,
        onEnter: (els) => {
          els.forEach((e) => e.setAttribute("data-in", ""));
          gsap.to(els, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.09, ease: "expo.out" });
        },
      });
    },
    { scope: root, dependencies: [filter] },
  );

  return (
    <div ref={root}>
      <div role="group" aria-label="Filter designs" className="flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={`h-10 rounded-full border px-4 text-sm font-semibold transition-colors duration-300 ${filter === f ? "border-coral bg-coral text-white" : "border-line bg-white text-ink-soft hover:border-ink hover:text-ink"}`}
          >
            {f}
            <span className={`ml-1.5 text-xs ${filter === f ? "text-white/70" : "text-ink-soft/60"}`}>{demos.filter((d) => matches(d, f)).length}</span>
          </button>
        ))}
      </div>

      <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((d, i) => (
          <li key={`${filter}-${d.slug}`} className="d-card group flex flex-col">
            <a href={demoHref(d)} target="_blank" rel="noopener" aria-label={`Open ${d.kind === "client" ? `${d.couple}'s invitation` : `the ${d.name} live demo`}`} className={`relative block overflow-hidden rounded-[1.75rem] ${i % 2 ? "bg-cream" : "bg-lilac"}`}>
              <span className={`absolute left-4 top-4 z-10 rounded-full px-3 py-1 text-[11px] font-semibold ${d.kind === "client" ? "bg-plum text-marigold" : "bg-white/85 text-ink-soft"}`}>{d.kind === "client" ? "Real wedding" : "Demo"}</span>
              <Devices d={d} />
            </a>
            <div className="mt-5 flex items-start justify-between gap-3">
              <h3 className="font-display text-xl font-medium tracking-[-0.01em]">{d.kind === "client" ? d.couple : d.name}</h3>
              <span className="hidden shrink-0 rounded-full bg-ink px-3 py-1 text-xs font-semibold text-white sm:inline">{d.lang}</span>
            </div>
            <p className="mt-2 line-clamp-2 text-sm max-sm:hidden leading-relaxed text-ink-soft">{d.description}</p>
            <ul className="mt-3 hidden flex-wrap gap-1.5 sm:flex">
              {d.features.slice(0, 3).map((f) => (
                <li key={f} className="rounded-full border border-line px-2.5 py-0.5 text-xs text-ink-soft">
                  {f}
                </li>
              ))}
            </ul>
            <div className="mt-auto flex items-center justify-between gap-4 pt-4 sm:justify-start sm:pt-5">
              <button type="button" onClick={() => openEnquiry({ design: designLabel(d) })} className="inline-flex h-10 items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-semibold text-white transition-colors duration-300 hover:bg-coral">
                Choose this <ArrowRight className="size-4" aria-hidden="true" />
              </button>
              <a href={demoHref(d)} target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-1 text-sm font-semibold underline decoration-line underline-offset-4 transition-colors hover:decoration-coral">
                {d.kind === "client" ? "Open invite" : "Live demo"} <ArrowUpRight className="size-4 text-coral" aria-hidden="true" />
              </a>
            </div>
          </li>
        ))}
      </ul>

      {limit && all.length > limit && (
        <div className="mt-14 text-center">
          <Link href="/demo" className="group inline-flex h-12 items-center gap-2 rounded-full border border-ink/15 bg-white px-6 text-sm font-semibold shadow-[0_12px_30px_-18px_rgb(59_26_40/0.4)] transition-colors hover:border-ink">
            See all {demos.length} designs <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
