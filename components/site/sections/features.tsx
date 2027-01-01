"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, CalendarHeart, Check, CheckCheck, Languages, MapPin, Navigation, UsersRound } from "lucide-react";
import { DemoButton } from "@/components/site/demo-dialog";
import { Phone, WhatsAppIcon } from "@/components/site/ui";
import { demoHref, linkPreviews } from "@/lib/demos";

gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, useGSAP);

const blocks = [
  {
    icon: CalendarHeart,
    title: "Every function, one link",
    body: "Haldi, mehendi, sangeet, wedding and reception, each with its own time, dress note and venue. Guests tap Directions and Google Maps takes them there.",
    bg: "bg-plum text-white",
    swoosh: "var(--color-coral)",
    demo: { slug: "ragi-saurabh", name: "Ragi & Saurabh", href: "/preview/to-ragi-saurabh-wedding", bg: "#f4ede0", light: false, shot: "/site/features/events.webp" },
    float: (
      <div className="flex w-56 gap-3 rounded-2xl bg-white p-3 text-ink shadow-2xl">
        <div className="grid size-14 shrink-0 place-items-center rounded-xl bg-[#e4ead9]">
          <MapPin className="size-6 text-coral" aria-hidden="true" />
        </div>
        <div className="min-w-0 text-left">
          <p className="text-sm font-semibold">Mehndi</p>
          <p className="text-xs text-ink-soft">Fri 15 Jan · 4:00 pm</p>
          <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-coral">
            <Navigation className="size-3" aria-hidden="true" /> Directions
          </p>
        </div>
      </div>
    ),
  },
  {
    icon: UsersRound,
    title: "RSVPs without the phone calls",
    body: "Guests reply with a headcount right inside the invite, so you know who's coming before the caterer asks. Royal adds a dashboard and export.",
    bg: "bg-leaf text-white",
    swoosh: "var(--color-marigold)",
    demo: { slug: "ananya-kabir", name: "Midnight Mosaic", bg: "#0f1b33", light: true, shot: "/site/features/rsvp.webp" },
    float: (
      <div className="w-52 rounded-2xl bg-white p-3.5 text-left text-ink shadow-2xl">
        <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-soft">New RSVP</p>
        <p className="mt-1 font-display text-lg font-semibold">Chatterjee family</p>
        <p className="mt-0.5 flex items-center gap-1 text-xs font-semibold text-leaf">
          <Check className="size-3.5" aria-hidden="true" /> Attending · 3 guests
        </p>
      </div>
    ),
  },
  {
    icon: Languages,
    title: "In the language at home",
    body: "English plus Marathi, Hindi, Gujarati or Punjabi. We confirm the script and wording with you, so it reads the way your family speaks.",
    bg: "bg-lilac text-ink",
    swoosh: "var(--color-plum)",
    demo: { slug: "vishal-bhakti", name: "Vishal & Bhakti", href: "/to-vishal-bhakti-wedding/en/", bg: "#5e4630", light: true, shot: "/site/features/lang-mr.webp" },
    float: null,
  },
];

/** The same real invite, captured in Marathi and in English. */
const LANGS = [
  { id: "en", label: "English", shot: "/site/features/lang-en.webp", cls: "" },
  { id: "mr", label: "मराठी", shot: "/site/features/lang-mr.webp", cls: "font-deva" },
] as const;

export function Features() {
  const root = useRef<HTMLElement>(null);
  const [lang, setLang] = useState<"en" | "mr">("mr");
  const [shot, setShot] = useState(0);
  const pv = linkPreviews[shot];

  // Rotate the real link previews; restarts after a manual pick.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setShot((n) => (n + 1) % linkPreviews.length), 4500);
    return () => clearTimeout(t);
  }, [shot]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".f-head > *", { y: 30, autoAlpha: 0, duration: 1.1, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: ".f-head", start: "top 85%", once: true } });
        gsap.utils.toArray<HTMLElement>(".f-block").forEach((block) => {
          const st = { trigger: block, start: "top 85%", end: "top 25%", scrub: 0.5 };
          // scale only: animating border-radius repainted the whole block every scroll frame
          gsap.from(block, { scale: 0.92, ease: "none", scrollTrigger: st });
          gsap.from(block.querySelectorAll(".f-swoosh path"), { drawSVG: "0%", ease: "none", scrollTrigger: { ...st, end: "center 40%" } });
          const phone = block.querySelector(".f-phone");
          if (phone) gsap.from(phone, { yPercent: 30, ease: "none", scrollTrigger: st });
          gsap.from(block.querySelector(".f-float"), { scale: 0.6, autoAlpha: 0, duration: 1, ease: "back.out(1.8)", scrollTrigger: { trigger: block, start: "top 45%", once: true } });
          gsap.from(block.querySelectorAll(".f-text > *"), { y: 30, autoAlpha: 0, duration: 1.1, stagger: 0.08, ease: "expo.out", scrollTrigger: { trigger: block, start: "top 70%", once: true } });
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} id="features" aria-labelledby="features-title" className="mx-auto max-w-6xl px-4 py-16 sm:px-5 sm:py-32">
      <div className="f-head mb-8 text-center sm:mb-12">
        <h2 id="features-title" className="font-display text-4xl font-medium tracking-[-0.03em] sm:text-6xl">
          Everything in one link
        </h2>
        <p className="mx-auto mt-4 max-w-md text-ink-soft">Functions, RSVPs, your language and your cover photo, all in the invite your family opens.</p>
      </div>
      <div className="grid gap-6 lg:grid-cols-6">
      {blocks.map((b, i) => {
        const wide = i === 0;
        return (
          <section key={b.title} aria-labelledby={`f-${i}`} className={`f-block relative flex flex-col overflow-hidden rounded-[2rem] ${b.bg} ${wide ? "lg:col-span-4 lg:flex-row" : "lg:col-span-2"}`}>
            <svg viewBox="0 0 600 600" className="f-swoosh absolute -right-20 bottom-0 h-[60%]" aria-hidden="true">
              <path d="M640 160 C480 40 270 120 300 300 C330 470 520 430 480 300 C430 150 180 200 80 650" fill="none" stroke={b.swoosh} strokeWidth="90" strokeLinecap="round" />
            </svg>
            <div className={`f-text relative p-7 sm:p-8 ${wide ? "lg:w-1/2 lg:self-center lg:pr-4" : ""}`}>
              <b.icon className="size-6 opacity-80" strokeWidth={1.6} aria-hidden="true" />
              <h3 id={`f-${i}`} className="mt-4 font-display text-2xl font-medium leading-[1.08] tracking-[-0.02em] sm:text-3xl">
                {b.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed opacity-95">{b.body}</p>
              <DemoButton href={demoHref(b.demo)} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold underline decoration-current/30 underline-offset-4 transition-[text-decoration-color] hover:decoration-current">
                Live demo: {b.demo.name} <ArrowUpRight className="size-4" aria-hidden="true" />
              </DemoButton>
            </div>
            <div className={`relative h-[16rem] shrink-0 sm:h-[17rem] ${wide ? "lg:h-auto lg:min-h-[24rem] lg:w-1/2" : "mt-auto"}`}>
              <div className={`f-phone absolute left-1/2 -translate-x-1/2 ${wide ? "-bottom-44 w-[12.5rem] lg:-bottom-40 lg:w-[14rem]" : "-bottom-32 w-[11.5rem]"}`}>
                <Phone bg={b.demo.bg} light={b.demo.light}>
                  {b.float ? (
                    // eslint-disable-next-line @next/next/no-img-element -- static screenshot, already sized
                    <img src={b.demo.shot} alt={`${b.demo.name} live demo`} loading="lazy" className="h-full w-full object-cover object-top" />
                  ) : (
                    LANGS.map((l) => (
                      // eslint-disable-next-line @next/next/no-img-element -- static screenshot, already sized
                      <img key={l.id} src={l.shot} alt={l.id === lang ? `${b.demo.name} live demo in ${l.label}` : ""} loading="lazy" className={`absolute inset-0 h-full w-full object-cover object-top transition-[opacity,filter] duration-500 ${l.id === lang ? "opacity-100 blur-0" : "opacity-0 blur-[2px]"}`} />
                    ))
                  )}
                </Phone>
              </div>
              <div className={`f-float absolute bottom-6 z-10 ${i === 1 ? "right-3" : "left-3 sm:left-6"}`}>
                {b.float ?? (
                  <div role="group" aria-label="Invite language" className="flex gap-1 rounded-full bg-white p-1 text-sm font-semibold text-ink shadow-2xl">
                    {LANGS.map((l) => (
                      <button key={l.id} type="button" aria-pressed={lang === l.id} onClick={() => setLang(l.id)} className={`rounded-full px-3.5 py-1.5 transition-colors duration-300 ${l.cls} ${lang === l.id ? "bg-ink text-white" : "text-ink-soft hover:text-ink"}`}>
                        {l.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>
        );
      })}

      {/* The link preview: what the family actually sees when the invite lands in WhatsApp. */}
      <section aria-labelledby="f-share" className="f-block relative flex flex-col overflow-hidden rounded-[2rem] bg-coral text-white lg:col-span-4 lg:flex-row">
        <svg viewBox="0 0 600 600" className="f-swoosh absolute -right-16 bottom-0 h-[70%]" aria-hidden="true">
          <path d="M640 160 C480 40 270 120 300 300 C330 470 520 430 480 300 C430 150 180 200 80 650" fill="none" stroke="var(--color-marigold)" strokeWidth="90" strokeLinecap="round" />
        </svg>
        <div className="f-text relative p-7 sm:p-8 lg:w-[44%] lg:self-center lg:pr-2">
          <WhatsAppIcon className="size-6 opacity-90" />
          <h3 id="f-share" className="mt-4 font-display text-2xl font-medium leading-[1.08] tracking-[-0.02em] sm:text-3xl">
            Your cover, in every chat
          </h3>
          <p className="mt-3 text-sm leading-relaxed opacity-95">Share the link and it opens as a proper card: your photo, your names, your date. Not a bare blue link in the family group.</p>
          <DemoButton href={pv.href} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold underline decoration-current/30 underline-offset-4 transition-[text-decoration-color] hover:decoration-current">
            See {pv.couple}&apos;s invite <ArrowUpRight className="size-4" aria-hidden="true" />
          </DemoButton>
        </div>
        <div className="relative flex flex-1 items-center justify-center px-5 pb-7 sm:px-8 lg:py-7 lg:pl-0">
          <div className="w-full max-w-[22rem] rounded-[1.5rem] bg-[#efe7dd] p-3 text-ink shadow-2xl sm:p-4">
            <p className="w-fit rounded-xl rounded-tl-sm bg-white px-3 py-1.5 text-[13px] shadow-sm">Is the wedding date fixed? 👀</p>
            <div key={pv.couple} className="f-float ml-auto mt-2.5 w-[88%] animate-[fadeUp_0.6s_cubic-bezier(0.22,1,0.36,1)] rounded-xl rounded-tr-sm bg-[#d9fdd3] p-1.5 shadow-sm motion-reduce:animate-none">
              <div className="overflow-hidden rounded-lg bg-[#f6fbf4]">
                {/* eslint-disable-next-line @next/next/no-img-element -- the invite's real Open Graph cover */}
                <img src={pv.cover} alt={`${pv.couple}'s WhatsApp link preview`} width={1200} height={630} loading="lazy" className="aspect-[1200/630] w-full object-cover" />
                <div className="px-3 py-2">
                  <p className="line-clamp-2 min-h-[2.25rem] text-[13px] font-semibold leading-snug">{pv.title}</p>
                  <p className="mt-0.5 line-clamp-2 min-h-[2rem] text-xs text-ink-soft">{pv.description}</p>
                  <p className="mt-1 text-[11px] text-ink-soft/80">aaiyeji.in</p>
                </div>
              </div>
              <p className="truncate px-1.5 pb-0.5 pt-1.5 text-[13px] text-[#027eb5] underline">aaiyeji.in/to-your-wedding</p>
              <p className="flex items-center justify-end gap-1 px-1 text-[10px] text-ink-soft">
                12:45 <CheckCheck className="size-3.5 text-[#53bdeb]" aria-hidden="true" />
              </p>
            </div>
            <div className="mt-1 flex justify-center">
              {linkPreviews.map((l, j) => (
                <button key={l.couple} type="button" aria-label={`Show ${l.couple}'s preview`} aria-pressed={j === shot} onClick={() => setShot(j)} className="grid h-8 place-items-center px-1.5">
                  <span className={`block h-1.5 rounded-full transition-all duration-300 ${j === shot ? "w-5 bg-coral" : "w-1.5 bg-ink/25"}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
      </div>
    </section>
  );
}
