// Wires the static invitation in index.html / en/index.html: loader gate, scroll reveal, scroll cue and music.
const MAX_VOL = 0.6; // peak music volume (0-1)

const body = document.body;
const gate = document.querySelector(".gate");
const audio = document.querySelector("audio");
const btn = document.querySelector(".mute");

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
scrollTo({ top: 0, behavior: "instant" });

// music: fades in on the first tap; the button only shows once the file is found
let fade = 0, ending = false, resume = false;
const fadeTo = (v, ms = 1600) => {
  clearInterval(fade);
  const s = audio.volume, t0 = performance.now();
  fade = setInterval(() => {
    const k = Math.min(1, (performance.now() - t0) / ms);
    audio.volume = s + (v - s) * k;
    if (k >= 1) {
      clearInterval(fade);
      if (!v) audio.pause();
    }
  }, 50);
};
const playMusic = () => {
  audio.volume = 0;
  audio.play().then(() => fadeTo(MAX_VOL)).catch(() => {});
};
audio.addEventListener("loadedmetadata", () => (btn.hidden = false), { once: true });
btn.addEventListener("click", () => (audio.paused ? playMusic() : fadeTo(0, 700)));
// the clip is short, so each repeat breathes: fade down near the end, restart quietly, fade back up (no hard loop click)
audio.addEventListener("timeupdate", () => {
  if (!audio.paused && audio.duration && audio.duration - audio.currentTime < 1.4 && !ending) {
    ending = true;
    fadeTo(0.15, 1200);
  }
});
audio.addEventListener("ended", () => {
  ending = false;
  audio.currentTime = 0;
  audio.volume = 0.15;
  audio.play().then(() => fadeTo(MAX_VOL, 1400)).catch(() => {});
});
audio.addEventListener("play", () => btn.classList.add("on"));
audio.addEventListener("pause", () => btn.classList.remove("on"));
// pause when the tab is hidden, resume when it comes back
document.addEventListener("visibilitychange", () => {
  if (document.hidden && !audio.paused) {
    resume = true;
    audio.pause();
  } else if (!document.hidden && resume) {
    resume = false;
    audio.play().catch(() => {});
  }
});

// smooth images: each one stays hidden until fully downloaded + decoded, then fades in (.wait in the CSS).
// Only JS hides them, so with no JS every image still shows.
for (const i of document.querySelectorAll("#app img")) {
  if (i.complete) continue;
  i.classList.add("wait");
  const show = () => i.classList.remove("wait");
  i.addEventListener("load", () => i.decode().catch(() => {}).then(show), { once: true });
  i.addEventListener("error", show, { once: true });
}

// loader: the gate stays disabled until the first-screen images + fonts are ready (max 8s).
// Everything below the fold is lazy and loads while the guest scrolls; music starts downloading after.
// decode the page's own <img>s so each waits for whichever file <picture> picked (phone or full)
const imgs = [...document.querySelectorAll('img[loading="eager"]')];
let done = 0;
const bump = () => gate.style.setProperty("--p", String(Math.min(1, ++done / (imgs.length + 1))));
Promise.race([
  Promise.all([...imgs.map((i) => i.decode().catch(() => {}).then(bump)), document.fonts.ready.then(bump)]),
  new Promise((r) => setTimeout(r, 8000)),
]).then(() => {
  gate.classList.add("ready");
  audio.preload = "auto";
  audio.load();
});

// opening gate: one tap opens the doors, starts the music, unlocks scrolling (see .gate.gone in the CSS)
gate.querySelector(".open").addEventListener("click", () => {
  if (!gate.classList.contains("ready")) return;
  scrollTo({ top: 0, behavior: "instant" });
  gate.classList.add("opening");
  body.classList.add("opened");
  playMusic();
  setTimeout(() => {
    gate.classList.add("gone");
    scrollTo({ top: 0, behavior: "instant" });
  }, 1300);
});

// hero scroll cue: hide it once the guest starts scrolling
const cue = () => {
  if (scrollY > 40) {
    body.classList.add("scrolled");
    removeEventListener("scroll", cue);
  }
};
addEventListener("scroll", cue, { passive: true });

// scroll reveal
const io = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in-view");
      io.unobserve(e.target);
    }),
  { threshold: 0.2 },
);
document.querySelectorAll(".r,.sec").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 4) * 90}ms`;
  io.observe(el);
});
