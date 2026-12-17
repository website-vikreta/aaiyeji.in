"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ArrowUpRight, Eye } from "lucide-react";
import { demos, demoHref, demoTier, designLabel, type Demo } from "@/lib/demos";
import { packages } from "@/lib/pricing";
import { openEnquiry } from "@/lib/site";
import { Phone } from "@/components/site/ui";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const filters = ["All", "Signature", "Royal", ...Array.from(new Set(demos.map((d) => d.culture)))];
const matches = (d: Demo, f: string) =>
  f === "All" || (f === "Signature" ? demoTier(d) === "signature" : f === "Royal" ? demoTier(d) === "royal" : d.culture === f);

/** Opens the enquiry form with both this design and its matching package tier preselected. */
export function ChooseDesign({ d, className = "h-10 px-4 text-sm" }: { d: Demo; className?: string }) {
  const pkg = packages.find((p) => p.id === demoTier(d));
  return (
    <button type="button" onClick={() => openEnquiry({ package: pkg?.name, design: designLabel(d) })} className={`inline-flex items-center gap-1.5 rounded-full bg-ink font-semibold text-white transition-colors duration-300 hover:bg-coral ${className}`}>
      Choose this <ArrowRight className="size-4" aria-hidden="true" />
    </button>
  );
}

/* eslint-disable @next/next/no-img-element -- static, pre-sized screenshots */
/** Mobile: just the phone view, big and centred. sm and up: laptop with the phone resting in front of it. */
export function Devices({ d }: { d: Demo }) {
  const label = `${d.kind === "client" ? d.couple : d.name}: ${d.culture} digital wedding invitation (${d.lang})`;
  return (
    <>
      <div className="px-[18%] pb-8 pt-14 sm:hidden">
        <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
          <Phone bg={d.bg} light={d.light}>
            <img src={`/site/demos/${d.slug}.webp`} alt={label} loading="lazy" className="h-full w-full object-cover object-top" />
          </Phone>
        </div>
      </div>
      <div className="relative hidden px-[7%] pb-[4%] pt-[7%] sm:block">
      <div className="transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5">
        <div className="mx-auto w-[88%] rounded-t-[0.9rem] bg-[#1d1417] p-[2.2%] pb-[3%] shadow-[0_30px_50px_-30px_rgb(59_26_40/0.7)]">
          <div className="aspect-[16/10] overflow-hidden rounded-[0.3rem] bg-black">
            <img src={`/site/demos/${d.slug}-desktop.webp`} alt={label} loading="lazy" className="h-full w-full object-cover object-top" />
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
export function DesignGrid({ limit, initialFilter = "All", showFilters = true }: { limit?: number; initialFilter?: string; showFilters?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState(filters.includes(initialFilter) ? initialFilter : "All");
  const [step, setStep] = useState(9);
  const [batches, setBatches] = useState(1);

  useEffect(() => {
    if (limit) return;
    const mq = matchMedia("(max-width: 767px)");
    const sync = () => setStep(mq.matches ? 6 : 9);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, [limit]);

  const all = demos.filter((d) => matches(d, filter));
  const list = limit ? all.slice(0, limit) : all.slice(0, batches * step);

  // Cards (re)enter whenever the filter or visible count changes; only ones not yet seen animate.
  useGSAP(
    () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const cards = gsap.utils.toArray<HTMLElement>(".d-card:not([data-in])");
      if (cards.length) {
        gsap.set(cards, { autoAlpha: 0, y: 60 });
        ScrollTrigger.batch(cards, {
          start: "top 92%",
          once: true,
          onEnter: (els) => {
            els.forEach((e) => e.setAttribute("data-in", ""));
            gsap.to(els, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.09, ease: "expo.out" });
          },
        });
      }
      ScrollTrigger.refresh();
    },
    { scope: root, dependencies: [filter, list.length] },
  );

  return (
    <div ref={root}>
      {showFilters && (
        <div role="group" aria-label="Filter designs" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={filter === f}
              onClick={() => {
                setFilter(f);
                setBatches(1);
              }}
              className={`h-10 rounded-full border px-4 text-sm font-semibold transition-colors duration-300 ${filter === f ? "border-coral bg-coral text-white" : "border-line bg-white text-ink-soft hover:border-ink hover:text-ink"}`}
            >
              {f}
              <span className={`ml-1.5 text-xs ${filter === f ? "text-white/70" : "text-ink-soft/60"}`}>{demos.filter((d) => matches(d, f)).length}</span>
            </button>
          ))}
        </div>
      )}

      <ul className={`${showFilters ? "mt-10" : ""} grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3`}>
        {list.map((d, i) => (
          <li key={`${filter}-${d.slug}`} className="d-card group flex flex-col">
            <Link href={`/demo/${d.slug}`} aria-label={`See ${d.kind === "client" ? `${d.couple}'s invitation` : `the ${d.name} design`}`} className={`relative block overflow-hidden rounded-[1.75rem] ${i % 2 ? "bg-cream" : "bg-lilac"}`}>
              {/* The whole card opens /demo/<slug>; the tier badge + eye sit in the corners. */}
              {(() => {
                const pkg = packages.find((p) => p.id === demoTier(d));
                const isRoyal = pkg?.id === "royal";
                return pkg ? (
                  <span className={`absolute left-3 top-3 z-10 inline-flex items-center rounded-full px-3 py-1 text-[11px] font-semibold tracking-wide ${isRoyal ? "bg-coral text-white shadow-sm" : "border border-ink/15 bg-white/90 text-ink backdrop-blur-xs"}`}>
                    {pkg.name} · {pkg.priceLabel}
                  </span>
                ) : null;
              })()}
              <span aria-hidden="true" className="absolute right-2.5 top-2.5 z-10 grid size-9 place-items-center rounded-full border-[1.5px] border-ink text-ink transition-[opacity,border-width] duration-300 hover:border hover:opacity-60 [&:hover_svg]:stroke-[1.25]">
                <Eye className="size-4 transition-[stroke-width] duration-300" />
              </span>
              <Devices d={d} />
            </Link>
            <div className="mt-5">
              <h3 className="truncate font-display text-xl font-medium tracking-[-0.01em]">
                <Link href={`/demo/${d.slug}`} className="hover:underline hover:decoration-coral hover:underline-offset-4">{d.kind === "client" ? d.couple : d.name}</Link>
              </h3>
            </div>
            <p className="mt-2 line-clamp-2 min-h-[2.85rem] text-sm max-sm:hidden leading-relaxed text-ink-soft">{d.description}</p>
            <div className="mt-auto flex items-center justify-between gap-4 pt-4 sm:justify-start sm:pt-5">
              <ChooseDesign d={d} />
              <a href={demoHref(d)} target="_blank" rel="noopener" className="inline-flex h-10 items-center gap-1 text-sm font-semibold underline decoration-line underline-offset-4 transition-colors hover:decoration-coral">
                {d.kind === "client" ? "Open invite" : "Live demo"} <ArrowUpRight className="size-4 text-coral" aria-hidden="true" />
              </a>
            </div>
          </li>
        ))}
      </ul>

      {!limit && list.length < all.length && (
        <div className="mt-14 text-center">
          <button
            type="button"
            onClick={() => setBatches((b) => b + 1)}
            className="group inline-flex h-12 items-center gap-2 rounded-full border border-ink/15 bg-white px-6 text-sm font-semibold text-ink shadow-[0_12px_30px_-18px_rgb(59_26_40/0.4)] transition-colors hover:border-ink"
          >
            See more ({all.length - list.length} left)
            <ArrowRight className="size-4 rotate-90 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
          </button>
        </div>
      )}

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
