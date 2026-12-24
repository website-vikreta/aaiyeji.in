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

/* Seal cracks, flap folds back, and the first screen itself slides out of the envelope and grows to full size.
   The card holds a small copy of the hero; the real one takes its place at the same size and spot, then grows. */
history.scrollRestoration = "manual";
const opener = $("#opener"), card = $(".env-card"), main = $("main"), hero = $("#hero");

/* The envelope and the first screen load before anything shows; the rest follows in the background.
   After 7 seconds it opens with whatever has arrived, so a bad connection never blocks the guest. */
const landing = [...$$("#opener img"), $(".hero-art")].map((img) => img.decode().catch(() => {}));
const letters = document.fonts.load("700 30px Amita", $("#names").textContent).catch(() => {});
Promise.race([Promise.all([...landing, letters]), new Promise((r) => setTimeout(r, 7000))]).then(() => {
  opener.classList.remove("wait");
  $$('img[loading="lazy"]').forEach((img) => (img.loading = "eager"));
  audio.preload = "auto"; // so the song starts right at the tap
});

const RISE = 0.52; // matches .rise .env-card in style.css
// A tap anywhere opens it; the seal stays a real button for keyboards and screen readers.
opener.addEventListener("click", async () => {
  if (opener.classList.contains("wait")) return;
  if (opener.classList.contains("crack")) {
    // Not before the flap moves, so an accidental double tap does not lose the opening.
    if (opener.classList.contains("unfold")) { skipped = true; skip(); }
    return;
  }
  play();
  scrollTo(0, 0);
  const page = opener.getBoundingClientRect(), from = card.getBoundingClientRect(), env = $(".envelope").getBoundingClientRect();
  const top = from.top - from.height * RISE, left = from.left - page.left, scale = from.width / page.width;
  const copy = hero.cloneNode(true);
  copy.removeAttribute("id");
  copy.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
  copy.style.cssText = `position:absolute;top:0;left:0;width:${page.width}px;height:${hero.offsetHeight}px;transform-origin:0 0;transform:scale(${scale})`;
  card.append(copy);

  for (const [step, ms] of [["crack", 550], ["unfold", 800], ["rise", 950]]) {
    opener.classList.add(step);
    if (step === "unfold") petals();
    await wait(ms);
  }
  main.classList.add("growing");
  // Start with only what shows above the pocket's V mouth (46% deep, see .env-body), end with the full screen.
  const w = page.width, h = page.height;
  const side = (env.top + env.height * 0.046 - top) / scale, tip = (env.top + env.height * 0.46 - top) / scale;
  const grow = main.animate([
    { transform: `translate(${left}px, ${top}px) scale(${scale})`, clipPath: `polygon(0px 0px, ${w}px 0px, ${w}px ${side}px, ${w / 2}px ${tip}px, 0px ${side}px)` },
    { transform: "translate(0px, 0px) scale(1)", clipPath: `polygon(0px 0px, ${w}px 0px, ${w}px ${h}px, ${w / 2}px ${h}px, 0px ${h}px)` },
  ], { duration: skipped ? 0 : 1000, easing: "cubic-bezier(.6, 0, .15, 1)", fill: "forwards" });
  await new Promise((r) => { grow.onfinish = r; });
  grow.cancel();
  main.classList.remove("growing");
  opener.remove();
  document.body.classList.replace("sealed", "open");
  main.inert = false;
  music.hidden = false;
  $$(".rv").forEach((el) => seen.observe(el));
});
