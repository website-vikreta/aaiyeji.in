"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { DemoButton } from "@/components/site/demo-dialog";
import { InstagramIcon } from "@/components/site/ui";
import { reels, type Reel } from "@/lib/reels";
import { instagramUrl } from "@/lib/site";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Same feel as the websitevikreta.com testimonials.
 * Desktop: a slow, continuous drift (40px/s) that stops while the mouse is over it.
 * Mobile: one card centred, a quick snap to the next every 2.4s, swipe to move, press and hold to stop.
 */
const COPIES = 4;

/** The whole card: an invite opens in the phone popup, anything else on Instagram. */
function ReelCard({ r, hidden, children }: { r: Reel; hidden: boolean; children: React.ReactNode }) {
  const props = { tabIndex: hidden ? -1 : undefined, className: "group relative block aspect-[9/16] w-full overflow-hidden rounded-[2.25rem] bg-plum" };
  return r.invite ? (
    <DemoButton href={r.invite} {...props}>{children}</DemoButton>
  ) : (
    <a href={r.href ?? instagramUrl} target="_blank" rel="noopener" {...props}>{children}</a>
  );
}

function slide(row: HTMLElement, desktop: boolean, count: number) {
  const [first, second] = row.children as unknown as HTMLElement[];
  if (!second) return;
  const card = first.getBoundingClientRect();
  const step = second.getBoundingClientRect().left - card.left;
  // One set of cards; the row holds COPIES sets, so wrapping by one set is never visible, even on a 2560px screen.
  const half = count * step;
  const off = ((row.parentElement!.clientWidth - card.width) / 2) % step;
  const wrap = gsap.utils.wrap(-half - step + off, -step + off);
  const pos = { x: -half + off };
  let paused = false;
  let last = Date.now();
  let holdUntil = 0; // desktop: after an arrow click, wait 4s before drifting again

  const render = () => gsap.set(row, { x: wrap(pos.x) });
  const move = (dir: 1 | -1) => {
    last = Date.now();
    gsap.to(pos, {
      x: Math.round((pos.x - off) / step - dir) * step + off,
      duration: 0.45,
      ease: "expo.out",
      overwrite: true,
      onUpdate: render,
    });
  };
  const tick = (_t: number, dt: number) => {
    if (desktop && !paused && Date.now() > holdUntil) {
      pos.x -= (40 * dt) / 1000;
      render();
    } else if (!desktop && !paused && Date.now() - last >= 2400) move(1);
  };
  render();
  gsap.ticker.add(tick);

  // Desktop: hover stops it. Mobile: a swipe moves one card, holding for 200ms stops it.
  let startX = 0;
  let swiped = false;
  // A swipe must not also open the invite under the finger.
  const noClick = (e: Event) => {
    if (!swiped) return;
    e.preventDefault();
    e.stopPropagation();
  };
  if (!desktop) row.addEventListener("click", noClick, true);
  let hold: ReturnType<typeof setTimeout> | undefined;
  const release = () => {
    clearTimeout(hold);
    paused = false;
    last = Date.now();
  };
  const on: [EventTarget, string, EventListener][] = desktop
    ? [
        [row, "mouseenter", () => (paused = true)],
        [row, "mouseleave", () => (paused = false)],
      ]
    : [
        [
          row,
          "pointerdown",
          (e) => {
            swiped = false;
            startX = (e as PointerEvent).clientX;
            hold = setTimeout(() => (paused = true), 200);
          },
        ],
        [
          row,
          "pointerup",
          (e) => {
            const dx = (e as PointerEvent).clientX - startX;
            release();
            swiped = Math.abs(dx) > 40;
            if (swiped) move(dx < 0 ? 1 : -1);
          },
        ],
        [row, "pointercancel", release],
        [window, "scroll", release],
      ];
  // The ‹ › arrows on both sides: one card back or forward.
  // They sit outside the row's clipping wrapper, so look them up from the section.
  row
    .closest("section")!
    .querySelectorAll<HTMLButtonElement>("[data-dir]")
    .forEach((b) =>
      on.push([
        b,
        "click",
        () => {
          holdUntil = Date.now() + 4000;
          move(b.dataset.dir === "1" ? 1 : -1);
        },
      ]),
    );
  on.forEach(([t, n, f]) => t.addEventListener(n, f, { passive: true }));
  return () => {
    gsap.ticker.remove(tick);
    clearTimeout(hold);
    row.removeEventListener("click", noClick, true);
    on.forEach(([t, n, f]) => t.removeEventListener(n, f));
  };
}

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
        onToggle: (s) =>
          videos.forEach(
            (v) => void (s.isActive ? v.play().catch(() => {}) : v.pause()),
          ),
      });
      const mm = gsap.matchMedia();
      mm.add(
        {
          desktop: "(min-width: 768px)",
          motion: "(prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { desktop, motion } = ctx.conditions as {
            desktop: boolean;
            motion: boolean;
          };
          if (!motion) return;
          return slide(row, desktop, reels.length);
        },
      );
      return () => mm.revert();
    },
    { scope: root },
  );

  if (!reels.length) return null;

  return (
    <section
      ref={root}
      id="reels"
      aria-labelledby="reels-title"
      className="overflow-hidden py-16 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 text-center">
        <h2
          id="reels-title"
          className="font-display text-4xl font-medium tracking-[-0.03em] sm:text-6xl"
        >
          See them come alive
        </h2>
        <p className="mx-auto mt-4 max-w-md text-ink-soft">
          Real couples, real invites. Tap a card to open theirs.
        </p>
      </div>

      {/* Edge to edge, like the missingpieceinvites testimonials: about five cards across on a laptop. */}
      <div className="relative mt-12">
        {([-1, 1] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            data-dir={dir}
            aria-label={dir < 0 ? "Previous invite" : "Next invite"}
            className={`absolute top-1/2 z-10 grid size-12 -translate-y-1/2 max-md:hidden place-items-center rounded-full bg-white/90 text-coral shadow-[0_12px_30px_-12px_rgb(59_26_40/0.55)] backdrop-blur transition-transform duration-300 hover:scale-105 active:scale-95 ${dir < 0 ? "left-6" : "right-6"}`}
          >
            {dir < 0 ? (
              <ChevronLeft className="size-5" aria-hidden="true" />
            ) : (
              <ChevronRight className="size-5" aria-hidden="true" />
            )}
          </button>
        ))}
        <div className="overflow-hidden">
          <ul className="reel-row flex w-max touch-pan-y gap-5">
            {Array.from({ length: COPIES }, () => reels)
              .flat()
              .map((r, i) => (
                <li
                  key={i}
                  aria-hidden={i >= reels.length}
                  className="w-[17rem] shrink-0 sm:w-[19rem] xl:w-[min(calc((100vw-5rem)/5),24rem)]"
                >
                  <ReelCard r={r} hidden={i >= reels.length}>
                    {/\.(mp4|webm|mov)$/i.test(r.src) ? (
                      <video
                        src={r.src}
                        poster={r.poster}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        className="size-full object-cover"
                      />
                    ) : (
                      // eslint-disable-next-line @next/next/no-img-element -- local photo
                      <img
                        src={r.src}
                        alt=""
                        loading="lazy"
                        className="size-full object-cover"
                      />
                    )}
                    <span
                      className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum to-transparent px-6 pb-7 text-center text-white ${r.quote ? "via-plum/90 via-60% pt-36" : "via-plum/70 pt-28"}`}
                    >
                      {r.quote && (
                        <span className="block font-display text-lg font-medium leading-snug tracking-[-0.01em] xl:text-base">
                          &ldquo;{r.quote}&rdquo;
                        </span>
                      )}
                      <span
                        className={`block text-sm font-semibold ${r.quote ? "mt-3" : ""}`}
                      >
                        {r.title}
                      </span>
                      {r.relation && (
                        <span className="block text-xs text-white/75">
                          {r.relation}
                        </span>
                      )}
                    </span>
                    {r.invite ? (
                      <span className="absolute right-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-ink shadow transition-transform duration-300 group-hover:scale-105">
                        Open invite ↗
                      </span>
                    ) : (
                      <InstagramIcon className="absolute right-5 top-5 size-5 text-white drop-shadow transition-transform duration-300 group-hover:scale-110" />
                    )}
                  </ReelCard>
                </li>
              ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
