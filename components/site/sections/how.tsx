"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, Check, Pencil, Users } from "lucide-react";
import { Phone } from "@/components/site/ui";
import { samples as demos } from "@/lib/demos";
import { openEnquiry } from "@/lib/site";
import { stepSlide } from "@/lib/step-slide";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const DEMO = "/site/demos/swanandi-aarav.webp";

/** Big phone rising from the bottom of the card, cropped by it. */
function CardPhone({ children, bg, light = false }: { children: React.ReactNode; bg: string; light?: boolean }) {
  return (
    <div className="absolute left-1/2 top-7 w-[14rem] -translate-x-1/2">
      <Phone bg={bg} light={light}>
        {children}
      </Phone>
    </div>
  );
}

/** Step 1: every real design sliding past, left to right. Rendered twice so the loop is seamless. */
function TemplatesVisual() {
  return (
    <div className="absolute inset-0 flex items-center overflow-hidden">
      <div className="how-reel flex w-max gap-4 pr-4">
        {[...demos, ...demos].map((d, i) => (
          <div key={i} className="w-[13rem] shrink-0 [zoom:0.66]">
            <Phone bg={d.bg} light={d.light}>
              {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
              <img src={`/site/demos/${d.slug}.webp`} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
            </Phone>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Step 2: the real demo on a phone, with a name being edited beside it. */
function DemoVisual() {
  return (
    <>
      <CardPhone bg="#7a1530" light>
        {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
        <img src={DEMO} alt="" loading="lazy" className="h-full w-full object-cover object-top" />
      </CardPhone>
      <span className="how-edit absolute right-[7%] top-14 z-10 inline-flex items-center gap-1 rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
        <Pencil className="size-3" aria-hidden="true" /> Edit
      </span>
      <div className="how-panel absolute bottom-6 left-[4%] z-10 w-40 rounded-xl bg-white p-3 text-left shadow-[0_20px_40px_-16px_rgb(59_26_40/0.55)]">
        <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">Your changes</p>
        <p className="mt-2 text-[10px] text-ink-soft">Bride&apos;s name</p>
        <p className="rounded-md bg-cream px-2 py-1 text-xs font-medium">Swanandi</p>
        <p className="mt-1.5 text-[10px] text-ink-soft">Groom&apos;s name</p>
        <p className="rounded-md border border-coral/50 bg-white px-2 py-1 text-xs font-medium">
          <span className="how-type inline-block overflow-hidden whitespace-nowrap align-bottom">Aarav</span>
          <span className="how-caret ml-px inline-block h-3 w-px translate-y-0.5 bg-ink" />
        </p>
      </div>
    </>
  );
}

/** Step 3: the link landing in a family WhatsApp group. */
function ShareVisual() {
  const left = "how-msg max-w-[82%] self-start rounded-xl rounded-tl-sm bg-white px-2.5 py-1.5 text-[11px] leading-snug text-ink shadow-sm";
  const right = "how-msg max-w-[82%] self-end rounded-xl rounded-tr-sm bg-[#d9fdd3] px-2.5 py-1.5 text-[11px] leading-snug text-ink shadow-sm";
  return (
    <CardPhone bg="#075e54" light>
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-2 px-3 pb-2 text-left text-white">
          <span className="grid size-7 place-items-center rounded-full bg-white/20"><Users className="size-3.5" aria-hidden="true" /></span>
          <span>
            <span className="block text-[12px] font-semibold leading-tight">Family group</span>
            <span className="block text-[9px] text-white/70">Aai, Baba, Tai, +24</span>
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-1.5 bg-[#efe7dd] px-2.5 pt-2.5 text-left">
          <p className={left}>Date finalised? 👀</p>
          <p className={right}>Yes! Here&apos;s our invite 💌</p>
          <div className={`${right} w-[82%] p-1`}>
            <span className="block overflow-hidden rounded-lg bg-white">
              {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot */}
              <img src={DEMO} alt="" loading="lazy" className="h-12 w-full object-cover object-[50%_30%]" />
              <span className="block px-2 py-1">
                <span className="block text-[10px] font-semibold">Swanandi &amp; Aarav · Shubh Vivah</span>
                <span className="block text-[9px] text-ink-soft">aaiyeji.in</span>
              </span>
            </span>
          </div>
          <p className={left}>So beautiful 😍 Who made it?</p>
          <p className={`${right} inline-flex items-center gap-1`}>
            Aaiyeji! <Check className="size-3 text-[#53bdeb]" aria-hidden="true" />
          </p>
        </div>
      </div>
    </CardPhone>
  );
}

const steps = [
  { visual: <TemplatesVisual />, time: `${demos.length} live designs`, title: "Choose your template", body: "Open the real demos, pick the one you love, and send us your names, dates and venues." },
  { visual: <DemoVisual />, time: "Within 4 hours", title: "See your first demo", body: "A working preview with your details, on your own phone. Tell us what to change." },
  { visual: <ShareVisual />, time: "24 to 72 hours", title: "Go live and share", body: "Essential in 24 hours, Signature in 48, Royal in 72. One link on WhatsApp." },
];

export function HowItWorks() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".how-card", { y: 60, autoAlpha: 0, duration: 1.1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: ".how-grid", start: "top 80%", once: true } });

        // Each card loops its little story while it is on screen.
        const loop = (card: HTMLElement, build: (tl: gsap.core.Timeline) => void) => {
          const tl = gsap.timeline({ repeat: -1, repeatDelay: 2.2, paused: true });
          build(tl);
          ScrollTrigger.create({ trigger: card, start: "top 85%", end: "bottom 10%", onToggle: (s) => void (s.isActive ? tl.play() : tl.pause()) });
        };
        // Step 1: snap one phone to the right, pause, repeat.
        const reel = root.current?.querySelector<HTMLElement>(".how-reel");
        const stop = reel ? stepSlide(reel) : () => {};
        const [, c2, c3] = gsap.utils.toArray<HTMLElement>(".how-card");
        loop(c2, (tl) =>
          tl
            .fromTo(c2.querySelector(".how-edit"), { scale: 0, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, duration: 0.5, ease: "back.out(2)" })
            .fromTo(c2.querySelector(".how-panel"), { y: 30, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: "expo.out" }, "-=0.1")
            .fromTo(c2.querySelector(".how-type"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.8, ease: "steps(5)" }, "+=0.2"),
        );
        loop(c3, (tl) => tl.fromTo(c3.querySelectorAll(".how-msg"), { y: 16, autoAlpha: 0, scale: 0.96 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(1.6)", stagger: 0.75 }));
        gsap.to(".how-caret", { autoAlpha: 0, duration: 0.5, repeat: -1, yoyo: true, ease: "steps(1)" });
        return stop;
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="how-it-works" aria-labelledby="how-title" className="bg-lilac/50 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center">
          <h2 id="how-title" className="font-display text-4xl font-medium tracking-[-0.03em] sm:text-6xl">
            How it works
          </h2>
          <p className="mx-auto mt-4 max-w-md text-ink-soft">From your details to a live invite, with a first look the same day.</p>
        </div>

        <ol className="how-grid mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="how-card flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white">
              <div aria-hidden="true" className="relative h-[25rem] overflow-hidden bg-cream">
                {s.visual}
              </div>
              <div className="flex flex-1 flex-col items-center px-6 pb-8 pt-6 text-center">
                <span className="rounded-full bg-marigold/20 px-3 py-1 text-xs font-semibold text-[#7a5520]">{s.time}</span>
                <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.01em]">
                  {i + 1} · {s.title}
                </h3>
                <p className="mt-2 max-w-[18rem] text-[15px] leading-relaxed text-ink-soft">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => openEnquiry()}
            className="group inline-flex h-12 items-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-white transition-colors duration-300 hover:bg-coral"
          >
            Start my invite
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
          <p className="text-xs text-ink-soft">Timing starts once your details are confirmed.</p>
        </div>
      </div>
    </section>
  );
}
