// Wires index.html (Marathi) and en/index.html (English): artwork sprite, opening doors,
// scroll reveal, and optional music.
import "./style.css";
import { sprite } from "./art.js";

// ---- settings ----
const MAX_VOL = 0.55;

const doc = document.documentElement;
doc.classList.add("js");
document.body.insertAdjacentHTML("afterbegin", sprite);

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
scrollTo(0, 0);

// ---- music (only if public/audio/music.mp3 exists: the button stays hidden otherwise) ----
const audio = document.querySelector("audio");
const mute = document.querySelector(".mute");
let fade = 0;
const fadeTo = (v, ms = 1500) => {
  clearInterval(fade);
  const s = audio.volume, t0 = performance.now();
  fade = setInterval(() => {
    const k = Math.min(1, (performance.now() - t0) / ms);
    audio.volume = s + (v - s) * k;
    if (k >= 1) { clearInterval(fade); if (!v) audio.pause(); }
  }, 50);
};
const playMusic = () => { audio.volume = 0; audio.play().then(() => fadeTo(MAX_VOL)).catch(() => {}); };
audio.addEventListener("loadedmetadata", () => (mute.hidden = false), { once: true });
audio.addEventListener("play", () => mute.classList.add("on"));
audio.addEventListener("pause", () => mute.classList.remove("on"));
mute.addEventListener("click", () => (audio.paused ? playMusic() : fadeTo(0, 600)));
document.addEventListener("visibilitychange", () => { if (document.hidden) audio.pause(); });

// ---- gate: ready once fonts are in (max 5s), one tap opens the doors ----
const gate = document.querySelector(".gate");
const openBtn = gate.querySelector(".open");
gate.style.setProperty("--p", ".4");
// show the gate only once the door art is decoded, so it fades in whole instead of popping in piece by piece
Promise.race([
  Promise.all((matchMedia("(min-width: 1000px)").matches ? ["door-wide-l", "door-wide-r"] : ["door-l", "door-r"]).map((n) => { const i = new Image(); i.src = `${import.meta.env.BASE_URL}img/${n}.webp`; return i.decode().catch(() => {}); })),
  new Promise((r) => setTimeout(r, 2500)),
]).then(() => requestAnimationFrame(() => gate.classList.add("shown")));
Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 5000))]).then(() => {
  gate.style.setProperty("--p", "1");
  gate.classList.add("ready");
  audio.preload = "auto";
  audio.load();
});
openBtn.addEventListener("click", () => {
  if (gate.classList.contains("opening")) return;
  gate.classList.add("ready", "shown", "opening");
  document.body.classList.add("opened");
  playMusic();
  setTimeout(() => gate.classList.add("gone"), 2000);
});

// ---- hero parallax: sky drifts slower than the page ----
const sky = document.querySelector(".hero .sky");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (sky && !still) {
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking || scrollY > innerHeight * 1.2) return;
    ticking = true;
    requestAnimationFrame(() => {
      sky.style.translate = `0 ${scrollY * 0.35}px`;
      ticking = false;
    });
  }, { passive: true });
}

// ---- scroll reveal ----
const io = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in-view");
  io.unobserve(e.target);
}), { threshold: 0.15 });
document.querySelectorAll(".r").forEach((el, i) => { if (!el.closest(".tl")) el.style.transitionDelay = `${(i % 3) * 80}ms`; io.observe(el); });


// ---- wide screens: the blurred sides follow the page from dusk into night ----
if (matchMedia("(min-width: 600px)").matches) {
  const root = document.documentElement;
  let busy = false;
  addEventListener("scroll", () => {
    if (busy) return;
    busy = true;
    requestAnimationFrame(() => {
      const p = scrollY / (root.scrollHeight - innerHeight || 1);
      root.style.setProperty("--night", Math.min(1, Math.max(0, (p - 0.55) / 0.4)).toFixed(3));
      busy = false;
    });
  }, { passive: true });
}
