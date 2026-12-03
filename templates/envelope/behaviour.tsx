"use client";

import { useEffect } from "react";

/* ---------- painted fallback decor (garlands, banana leaves, diyas), used only if an image fails ---------- */
const jasmine = (x: number, y: number, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-4.2" rx="2.6" ry="4.4" fill="#FFFDF7" stroke="#E9DCC4" stroke-width=".5" transform="rotate(${a})"/>`).join("")}<circle r="1.8" fill="#F1D28A"/></g>`;
const rose = (x: number, y: number, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><circle r="6" fill="#B5222F"/><circle r="4.2" fill="#C93441"/><path d="M-3 -1a3 3 0 0 1 6 0M-2 2a2 2 0 0 0 4 0" stroke="#8A1622" stroke-width=".9" fill="none"/></g>`;
const marigold = (x: number, y: number, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><circle r="6.5" fill="#E98A1E"/><circle r="6.5" fill="none" stroke="#F6B14A" stroke-width="2" stroke-dasharray="1.6 1.8"/><circle r="3.2" fill="#F5A72E"/></g>`;
function strand(x: number, len: number, step: number, seed: number) {
  let g = `<line x1="${x}" y1="0" x2="${x}" y2="${len}" stroke="#7E9C55" stroke-width=".8"/>`;
  for (let y = 8, i = 0; y < len; y += step, i++) g += (i + seed) % 5 === 2 ? rose(x, y, 0.9) : jasmine(x + (i % 2 ? 1.5 : -1.5), y, 1);
  return g + rose(x, len + 4, 0.7);
}
const leaf = (x: number, y: number, rot: number, sc: number, flip: number) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${flip ? -sc : sc} ${sc})">
  <path d="M0 0C-34-70-40-170-8-260C34-170 38-70 0 0Z" fill="url(#lg)"/>
  <path d="M0 0C-4-90-6-170-8-260" stroke="#2F5A26" stroke-width="2" fill="none"/>
  ${[...Array(9)].map((_, i) => `<path d="M${-2 - i * 0.6} ${-24 - i * 26}l${i % 2 ? -24 : 22} -18" stroke="#3C6A2E" stroke-opacity=".55" stroke-width="1.1"/>`).join("")}
</g>`;
const diya = (x: number, y: number, s: number) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="-22" rx="6" ry="13" fill="#FFC85A" opacity=".35"/><path d="M0-30c-5 8-5 13 0 17 5-4 5-9 0-17z" fill="#FFB43A"/><path d="M-24-12h48c-3 12-13 18-24 18s-21-6-24-18z" fill="#C99640"/><path d="M-24-12h48" stroke="#8E6526" stroke-width="2"/></g>`;
const DEFS = `<defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6C9A47"/><stop offset="1" stop-color="#3E6E32"/></linearGradient></defs>`;
const W = 480;
const decor: Record<string, (h: number) => string> = {
  opener: (h) => `${strand(18, h * 0.62, 15, 0)}${strand(40, h * 0.42, 15, 3)}${strand(W - 18, h * 0.62, 15, 1)}${strand(W - 40, h * 0.42, 15, 4)}
    ${leaf(-10, h + 20, 24, 1.3, 0)}${leaf(40, h + 30, 8, 1.05, 0)}${leaf(W + 10, h + 20, -24, 1.3, 1)}${leaf(W - 40, h + 30, -8, 1.05, 1)}
    ${diya(70, h - 40, 1)}${diya(W - 70, h - 40, 1)}${[...Array(7)].map((_, i) => marigold(110 + i * 44, h - 18 - (i % 2) * 8, 1.1)).join("")}`,
  hero: (h) => `${leaf(-20, h * 0.6, 30, 1.2, 0)}${leaf(W + 20, h * 0.55, -28, 1.15, 1)}${[...Array(6)].map((_, i) => marigold(30 + i * 16, h * 0.58 + (i % 2) * 10, 1)).join("")}${[...Array(5)].map((_, i) => jasmine(40 + i * 14, h * 0.55 - (i % 2) * 8, 1.4)).join("")}`,
  blessings: (h) => `${strand(W - 22, h * 0.7, 15, 2)}${strand(W - 44, h * 0.5, 15, 0)}${leaf(W + 30, h, -20, 1.25, 1)}${leaf(-30, h + 10, 22, 1, 0)}${diya(W - 80, h - 30, 1.2)}`,
  kolam: (h) => `${[...Array(8)].map((_, i) => marigold(20 + i * 62, h - 30 - (i % 3) * 12, 1.4)).join("")}${diya(W / 2, h * 0.62, 1.6)}${diya(W / 2 - 110, h * 0.7, 1.1)}${diya(W / 2 + 110, h * 0.7, 1.1)}`,
  mandap: (h) => `${[...Array(13)].map((_, i) => strand(W * 0.2 + i * W * 0.05, h * 0.28 + Math.sin(i) * 0.06 * h, 14, i)).join("")}${leaf(-10, h, 26, 1.4, 0)}${leaf(W + 10, h, -26, 1.4, 1)}`,
  celebrations: (h) => `${strand(20, h * 0.55, 15, 1)}${strand(36, h * 0.38, 15, 3)}${leaf(W + 40, h * 0.32, -40, 1.05, 1)}${leaf(W + 30, h * 0.98, -18, 1, 1)}${leaf(-30, h * 0.95, 26, 1.1, 0)}${diya(70, h - 40, 1)}`,
  venue: (h) => `${leaf(-20, h, 24, 1.5, 0)}${leaf(W + 20, h, -24, 1.5, 1)}${[...Array(6)].map((_, i) => diya(90 + i * 60, h - 40 - i * 28, 0.9 - i * 0.08)).join("")}`,
};

/** Wires the server-rendered invitation: image slots, envelope opening, petals, music, reveal, parallax. Renders nothing. */
export function EnvelopeBehaviour({ playMusic, pauseMusic }: { playMusic: string; pauseMusic: string }) {
  useEffect(() => {
    const ac = new AbortController();
    const on = { signal: ac.signal };
    const timers: number[] = [];
    const $ = <T extends Element = HTMLElement>(s: string) => document.querySelector<T>(s)!;
    const $$ = <T extends Element = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];
    const body = document.body;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    body.classList.add("locked");

    /* ---------- image slots ----------
       One webp per slot, in two widths: 720px for 1x/small 2x screens, 1024px otherwise.
       Opener + hero load straight away; the rest load ~1.5 screens before they scroll in. */
    const BIG = Math.min(innerWidth, 480) * (devicePixelRatio || 1) > 760;
    function paintDecor() {
      $$("[data-decor]").forEach((el) => {
        const slot = el.parentElement!.querySelector("[data-img]");
        if (slot && !slot.classList.contains("no-img")) return;
        const h = Math.round((el.offsetHeight * W) / el.offsetWidth);
        el.innerHTML = `<svg viewBox="0 0 ${W} ${h}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">${DEFS}${decor[el.dataset.decor!](h)}</svg>`;
      });
    }
    function load(el: HTMLElement) {
      if (el.dataset.loaded) return;
      el.dataset.loaded = "1";
      const url = `${el.dataset.img}${BIG ? "" : "-720"}.webp`, im = new Image();
      im.decoding = "async";
      im.onload = () => {
        el.style.backgroundImage = `url("${url}")`;
        el.classList.add("has-img");
      };
      im.onerror = () => {
        el.classList.add("no-img");
        paintDecor();
      };
      im.src = url;
    }
    const slots = $$("[data-img]");
    const eager = slots.filter((el) => el.closest("#opener,#hero"));
    eager.forEach(load);
    const lazy = slots.filter((el) => !eager.includes(el));
    let lio: IntersectionObserver | undefined;
    // held back until the envelope opens so they don't compete with the first paint
    const startLazy = () => {
      lio = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        load(e.target as HTMLElement);
        lio!.unobserve(e.target);
      }), { rootMargin: "150% 0px" });
      lazy.forEach((el) => lio!.observe(el));
    };

    // lace around the seal
    $("#lace").innerHTML = [...Array(11)]
      .map((_, i) => {
        const a = Math.PI * (i / 10), x = 100 - Math.cos(a) * 78, y = 44 + Math.sin(a) * -26 + 26;
        return i % 3 === 1 ? rose(x, y, 0.8) : jasmine(x, y, 1.35);
      })
      .join("");

    /* ---------- petals ---------- */
    const COLORS = ["#C8323C", "#B5222F", "#E06A5A", "#E98A1E", "#F2A3A0", "#C8323C"];
    $("#petals").innerHTML = reduce
      ? ""
      : [...Array(18)]
          .map((_, i) => {
            const s = 9 + Math.random() * 9;
            return `<span class="petal" style="left:${(i * 5.7 + Math.random() * 4) % 100}%;width:${s}px;height:${s * 0.78}px;background:radial-gradient(circle at 30% 30%,${COLORS[i % 6]}cc,${COLORS[(i + 1) % 6]});--d:${9 + Math.random() * 8}s;--dl:${-Math.random() * 14}s;--x:${(Math.random() - 0.5) * 120}px;--r:${(Math.random() > 0.5 ? 1 : -1) * (200 + Math.random() * 260)}deg"></span>`;
          })
          .join("");

    /* ---------- music ---------- */
    const audio = $<HTMLAudioElement>("#audio"), mBtn = $("#music");
    let playing = false;
    const setM = () => {
      mBtn.classList.toggle("on", playing);
      mBtn.setAttribute("aria-pressed", String(playing));
      mBtn.setAttribute("aria-label", playing ? pauseMusic : playMusic);
    };
    const play = () => {
      audio.volume = 0.45;
      audio.play().then(() => ((playing = true), setM())).catch(() => ((playing = false), setM()));
    };
    mBtn.addEventListener("click", () => {
      if (playing) {
        audio.pause();
        playing = false;
        setM();
      } else play();
    }, on);

    /* ---------- reveal ---------- */
    let io: IntersectionObserver | undefined;
    const reveal = () => {
      io = new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io!.unobserve(e.target);
      }), { threshold: 0.18 });
      $$(".rv").forEach((el, i) => {
        el.style.transitionDelay = (el.closest("#hero") ? 0.25 + i * 0.12 : 0) + "s";
        io!.observe(el);
      });
    };

    /* ---------- envelope open ---------- */
    const opener = $("#opener"), env = $(".env-wrap");
    let done = false;
    const open = () => {
      if (done) return;
      done = true;
      play();
      startLazy();
      env.classList.add("opening");
      timers.push(window.setTimeout(() => env.classList.add("opened"), 600));
      timers.push(window.setTimeout(() => {
        opener.classList.add("gone");
        body.classList.remove("locked");
        mBtn.classList.add("show");
        reveal();
      }, reduce ? 100 : 2300));
      timers.push(window.setTimeout(() => (opener.style.display = "none"), reduce ? 600 : 3500));
    };
    $("#seal").addEventListener("click", open, on);
    opener.addEventListener("click", (e) => {
      if ((e.target as Element).closest(".envelope,.tap")) open();
    }, on);

    /* ---------- parallax ---------- */
    const layers = $$("main [data-speed]");
    let tick = false;
    const frame = () => {
      tick = false;
      if (reduce) return;
      const vh = innerHeight;
      layers.forEach((el) => {
        const r = el.parentElement!.getBoundingClientRect();
        if (r.bottom < -100 || r.top > vh + 100) return;
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.transform = `translate3d(0,${(-p * parseFloat(el.dataset.speed!) * 100).toFixed(2)}px,0) scale(1.02)`;
      });
    };
    addEventListener("scroll", () => {
      if (!tick) {
        tick = true;
        requestAnimationFrame(frame);
      }
    }, { ...on, passive: true });
    addEventListener("resize", () => (paintDecor(), frame()), { ...on, passive: true });
    frame();

    return () => {
      ac.abort();
      lio?.disconnect();
      io?.disconnect();
      timers.forEach(clearTimeout);
      audio.pause();
      body.classList.remove("locked");
    };
  }, [playMusic, pauseMusic]);

  return null;
}
