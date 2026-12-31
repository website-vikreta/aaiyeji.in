"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Phone } from "@/components/site/ui";
import { heroDemos as demos, demoHref, demoOccasion } from "@/lib/demos";
import { openEnquiry } from "@/lib/site";
import { track } from "@/lib/analytics";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const n = demos.length;
// Fanned slots by distance from centre (0..3): horizontal step in phone widths, drop %, scale, tilt.
const K_WIDE = [0, 1.2, 2.2, 3];
const K_NARROW = [0, 1, 1.8, 2.4]; // phones: a clear gap between neighbours, not touching
const Y = [0, 9, 22, 30];
const S = [1, 0.8, 0.62, 0.5];
const R = [0, 4, 8, 12];
const STEP = 0.9; // seconds each move takes
const WAIT = 1.7; // seconds each phone rests in place
const lerp = (arr: number[], t: number) => {
  const i = Math.min(Math.floor(t), arr.length - 2);
  return arr[i] + (arr[i + 1] - arr[i]) * (t - i);
};
/** Phone i's continuous signed distance from centre at ring position p, wrapped to (-n/2, n/2]. */
const dist = (i: number, p: number) => {
  const d = (((i - p) % n) + n) % n;
  return d > n / 2 ? d - n : d;
};

/** Phone i's transform at signed distance x from centre. */
const fan = (x: number, wide: boolean) => {
  const a = Math.min(Math.abs(x), 3.6); // keeps sliding outward past slot 3 until it is off-screen
  const sign = Math.sign(x);
  const K = wide ? K_WIDE : K_NARROW;
  return `translateX(calc(-50% + ${sign * lerp(K, a) * 100}%)) translateY(${lerp(Y, a)}%) rotate(${sign * lerp(R, a)}deg) scale(${lerp(S, a)})`;
};

/** Centre three phones fully visible, the next pair half faded, everything beyond fading out. */
const fade = (x: number) => {
  const a = Math.abs(x);
  return a <= 1 ? 1 : a <= 2 ? 1 - 0.65 * (a - 1) : Math.max(0, (0.35 * (3.2 - a)) / 1.2);
};

/** Place every phone along the fan for ring position p. Transform and opacity only (compositor-cheap);
 *  no per-frame filter, which forced every phone to repaint each frame. */
function layout(els: HTMLElement[], p: number, wide: boolean) {
  els.forEach((el, i) => {
    const x = dist(i, p);
    // Mobile only: keep off-stage phones hidden so the browser skips loading/compositing ~36 invisible frames.
    if (!wide) {
      const off = Math.abs(x) > 3.4;
      el.style.display = off ? "none" : "block";
      if (off) {
        el.firstElementChild?.classList.remove("h-in");
        return;
      }
    } else {
      el.style.display = "";
    }
    el.style.transform = fan(x, wide);
    el.style.opacity = String(fade(x));
    el.style.zIndex = String(100 - Math.round(Math.abs(x) * 10));
    el.style.pointerEvents = Math.abs(x) > 2.4 ? "none" : "";
  });
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const [names, setNames] = useState("");
  const ring = useRef({ p: 0 });
  const auto = useRef<gsap.core.Tween | null>(null);

  // Tick, rest, tick, rest: the ring position only ever grows by whole steps, so phones always move forward.
  useEffect(() => {
    const els = gsap.utils.toArray<HTMLElement>(".h-ring > button");
    const wideMq = matchMedia("(min-width: 768px)");
    // Write styles only when the ring actually moved (it rests ~65% of the time) or the breakpoint flipped.
    let last = "";
    const draw = () => {
      const key = `${ring.current.p}|${wideMq.matches}`;
      if (key === last) return;
      last = key;
      layout(els, ring.current.p, wideMq.matches);
    };
    draw();
    gsap.ticker.add(draw);
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      auto.current = gsap.to(ring.current, { p: "+=1", duration: STEP, ease: "power3.inOut", delay: 1.6, repeat: -1, repeatDelay: WAIT, repeatRefresh: true });
    }
    // Stop the carousel while the hero is off-screen, so it costs nothing while you read the rest of the page.
    const io = new IntersectionObserver(([e]) => void (e.isIntersecting ? auto.current?.resume() : auto.current?.pause()));
    if (root.current) io.observe(root.current);
    return () => {
      io.disconnect();
      gsap.ticker.remove(draw);
      auto.current?.kill();
    };
  }, []);

  /** Clicking a phone: open it if it is centred, else bring it to the centre, then carry on ticking. */
  const select = (i: number) => {
    const x = Math.round(dist(i, ring.current.p));
    if (x === 0) {
      const href = demoHref(demos[i]);
      const label = `Open invite: ${demos[i].slug}`;
      track("cta_click", {
        cta_label: label,
        cta_href: href,
        cta_type: "link",
        cta_section: "top",
        page_path: location.pathname,
      });
      window.clarity?.("event", `click: ${label}`);
      return window.open(href, "_blank", "noopener");
    }
    move(x);
  };

  /** Manual move by d phones (arrows / side taps); the auto ticking resumes after a rest. */
  const manual = useRef<gsap.core.Tween | null>(null);
  const move = (d: number) => {
    auto.current?.pause();
    const from = manual.current?.isActive() ? (manual.current.vars.p as number) : Math.round(ring.current.p);
    manual.current?.kill();
    manual.current = gsap.to(ring.current, {
      p: from + d,
      duration: STEP,
      ease: "power3.inOut",
      onComplete: () => void auto.current?.invalidate().restart(true),
    });
  };

  useGSAP(
    () => {
      // The intro (words, ring, fades, ribbon, phones) is CSS in globals.css (.h-word etc.), so it starts
      // at first paint instead of after hydration; GSAP only does the scroll and pointer parallax.
      const mm = gsap.matchMedia();
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", fine: "(pointer: fine)" }, (ctx) => {
        const { motion, fine } = ctx.conditions as Record<string, boolean>;
        if (!motion) return;
        const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: 0.5 };
        gsap.to(".h-ring", { y: 40, ease: "none", scrollTrigger: st });

        if (fine) {
          const layers = gsap.utils.toArray<HTMLElement>("[data-depth]").map((el) => ({
            d: Number(el.dataset.depth),
            x: gsap.quickTo(el, "x", { duration: 1.2, ease: "power3.out" }),
          }));
          const move = (e: PointerEvent) => layers.forEach((l) => l.x((e.clientX / innerWidth - 0.5) * 36 * l.d));
          addEventListener("pointermove", move);
          return () => removeEventListener("pointermove", move);
        }
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  let wi = 0; // running word index, staggers the CSS rise
  const wordStyle = () => ({ "--i": wi++ }) as React.CSSProperties;
  const words = (text: string) =>
    text.split(" ").map((w, i) => (
      <span key={w + i} className="inline-block overflow-hidden pb-[0.1em] align-top">
        <span className="h-word inline-block" style={wordStyle()}>{w}&nbsp;</span>
      </span>
    ));

  return (
    <section ref={root} id="top" className="relative isolate overflow-hidden bg-cream pb-16 pt-32 sm:pt-40">

      <div className="relative z-10 mx-auto max-w-5xl px-5 text-center">
        <h1 className="font-display text-[2.6rem] font-medium leading-[1.02] tracking-[-0.04em] text-ink sm:text-[3.4rem] lg:text-[4.75rem]" aria-label="A beautiful way to say you're invited.">
          <span aria-hidden="true">
            {words("A beautiful")}
            {words("way to say,")}
            <br className="hidden sm:block" />
            {/* The "o" in you're is an engagement ring. */}
            <span className="inline-block overflow-hidden pb-[0.1em] align-top">
              <span className="h-word inline-block" style={wordStyle()}>
                y
                {/* eslint-disable-next-line @next/next/no-img-element -- inline glyph-sized image */}
                <img src="/site/ring.webp" alt="" width={158} height={192} className="h-gem mx-[0.01em] inline-block h-[0.8em] w-auto align-[-0.03em] drop-shadow-[0_4px_6px_rgb(112_35_63/0.18)]" />
                u&apos;re&nbsp;
              </span>
            </span>
            {words("invited.")}
          </span>
        </h1>
        <p className="h-fade mx-auto mt-6 max-w-md text-base text-ink-soft sm:text-lg">
          Wedding and family invitations as one beautiful link, ready to share on WhatsApp.
        </p>

        <form
          style={{ "--i": 1 } as React.CSSProperties}
          className="h-fade mx-auto mt-8 flex max-w-md items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-[0_12px_30px_-18px_rgb(27_20_36/0.35)]"
          onSubmit={(e) => {
            e.preventDefault();
            openEnquiry({ names: names.trim() });
          }}
        >
          <label htmlFor="names" className="sr-only">
            Your names
          </label>
          <input
            id="names"
            value={names}
            onChange={(e) => setNames(e.target.value)}
            placeholder="e.g. Riya & Arjun"
            className="min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-[15px] sm:text-sm sm:placeholder:text-sm placeholder:text-ink-soft/70"
            maxLength={40}
          />
          <button className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-ink px-4 text-sm font-semibold text-white transition-colors hover:bg-coral">
            Make mine <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </form>
      </div>

      {/* Stage */}
      <div className="relative mx-auto mt-12 h-[27rem] max-w-6xl sm:mt-16 sm:h-[39rem]">
        <svg viewBox="0 0 1200 520" preserveAspectRatio="none" className="h-ribbon absolute inset-x-0 bottom-0 h-[92%] w-full [mask-image:linear-gradient(to_bottom,#000_70%,transparent)]" aria-hidden="true">
          <path
            pathLength={1}
            d="M60 560 C160 330 330 150 520 170 C720 190 700 430 600 430 C480 430 500 170 720 110 C900 60 1060 250 1150 560"
            fill="none"
            stroke="var(--color-marigold)"
            strokeWidth="64"
            strokeLinecap="round"
          />
        </svg>

        <div
          data-depth="0.5"
          className="h-ring absolute inset-0"
        >
          {demos.map((d, i) => {
            const near = Math.abs(dist(i, 0));
            return (
              <button
                key={d.slug}
                type="button"
                tabIndex={-1}
                data-no-track
                aria-label={`Open the ${d.name} live demo`}
                onClick={() => select(i)}
                // Server-rendered starting slot (narrow / md+), so phones sit in the fan before JS takes over.
                className={`absolute left-1/2 top-0 w-[12rem] cursor-pointer [transform:var(--fan-n)] sm:w-[17rem] md:will-change-transform md:[transform:var(--fan-w)] ${near > 3.2 ? "hidden md:block" : ""}`}
                style={{ opacity: fade(dist(i, 0)), zIndex: 100 - Math.round(near * 10), "--fan-n": fan(dist(i, 0), false), "--fan-w": fan(dist(i, 0), true) } as React.CSSProperties}
              >
                <div className="h-in" style={{ "--i": near } as React.CSSProperties}>
                  <Phone bg={d.bg} light={d.light}>
                    {/* eslint-disable-next-line @next/next/no-img-element -- static screenshot, already sized */}
                    <img src={`/site/demos/${d.slug}.webp`} alt={`${d.name}: ${d.culture} digital ${demoOccasion(d)} invitation website (${d.lang})`} draggable={false} fetchPriority={near === 0 ? "high" : "auto"} loading={near <= 1 ? "eager" : "lazy"} className="h-full w-full object-cover object-top" />
                  </Phone>
                </div>
              </button>
            );
          })}
        </div>
        {([-1, 1] as const).map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => move(d)}
            aria-label={d < 0 ? "Previous design" : "Next design"}
            style={{ "--i": 2 } as React.CSSProperties}
            className={`h-fade absolute top-[calc(36%+2.5rem)] z-[200] grid size-11 place-items-center rounded-full border border-line bg-white/85 text-ink shadow-[0_14px_30px_-14px_rgb(59_26_40/0.5)] backdrop-blur transition-[background-color,color,transform] duration-300 hover:scale-105 hover:bg-coral hover:text-white active:scale-95 sm:size-12 ${d < 0 ? "left-3 sm:left-6" : "right-3 sm:right-6"}`}
          >
            {d < 0 ? <ArrowLeft className="size-5" aria-hidden="true" /> : <ArrowRight className="size-5" aria-hidden="true" />}
          </button>
        ))}
        <ul className="sr-only">
          {demos.map((d) => (
            <li key={d.slug}>
              <a href={demoHref(d)}>{d.name} live demo</a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
