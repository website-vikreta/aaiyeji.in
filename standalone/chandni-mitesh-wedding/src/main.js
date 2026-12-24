const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
// Pauses between the opening steps; a second tap jumps straight to the invitation.
let skip = () => {}, skipped = reduce;
const wait = (ms) => new Promise((r) => { skip = r; setTimeout(r, skipped ? 0 : ms); });

/* Petals: a burst when the seal breaks, removed once they have fallen. */
function petals() {
  if (reduce) return;
  const colours = ["#E59A1C", "#C9741A", "#A3212B", "#E7A6A1"];
  $("#petals").innerHTML = Array.from({ length: 34 }, (_, i) => {
    const size = 8 + Math.random() * 9;
    return `<span style="left:${Math.random() * 100}%;width:${size}px;height:${size * 0.72}px;background:${colours[i % 4]};--x:${Math.random() * 120 - 60}px;--r:${Math.random() * 720 - 360}deg;animation-duration:${3 + Math.random() * 3}s;animation-delay:${Math.random() * 1.4}s"></span>`;
  }).join("");
  setTimeout(() => $("#petals").remove(), 8000);
}

/* Music starts only from the guest's tap. */
const audio = $("#audio"), music = $("#music");
const showMusic = () => {
  music.classList.toggle("on", !audio.paused);
  music.setAttribute("aria-label", audio.paused ? music.dataset.play : music.dataset.pause);
};
audio.volume = 0.45;
audio.addEventListener("play", showMusic);
audio.addEventListener("pause", showMusic);
const play = () => audio.play().catch(showMusic);
music.addEventListener("click", () => (audio.paused ? play() : audio.pause()));

/* Sections rise in as they are reached. */
const seen = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  seen.unobserve(e.target);
}), { threshold: 0.15 });

/* Countdown */
const left = $("#count"), until = new Date(left.dataset.date).getTime();
function tick() {
  const s = Math.max(0, Math.floor((until - Date.now()) / 1000));
  const v = { d: Math.floor(s / 86400), h: Math.floor(s / 3600) % 24, m: Math.floor(s / 60) % 60, s: s % 60 };
  left.querySelectorAll("dd").forEach((el) => (el.textContent = v[el.dataset.u]));
}
tick();
setInterval(tick, 1000);

/* Seal cracks, flap folds back, the kankotri slides out, comes forward, unfolds, then the hero takes over. */
history.scrollRestoration = "manual";
const opener = $("#opener");
$("#seal").addEventListener("click", async (e) => {
  if (opener.classList.contains("crack")) return;
  e.stopPropagation();
  opener.addEventListener("click", () => { skipped = true; skip(); });
  play();
  for (const [step, ms] of [["crack", 550], ["unfold", 850], ["rise", 900], ["out", 800], ["read", 2700]]) {
    opener.classList.add(step);
    if (step === "unfold") petals();
    await wait(ms);
  }
  scrollTo(0, 0);
  opener.classList.add("gone");
  document.body.classList.replace("sealed", "open");
  $("main").inert = false;
  music.hidden = false;
  $$(".rv").forEach((el) => seen.observe(el));
  setTimeout(() => opener.remove(), 1000);
});
