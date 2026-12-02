import "./style.css";
import { content, couple, mapsUrl, eventMeta } from "./content.js";

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
scrollTo({ top: 0, behavior: "instant" });

const c = content[document.documentElement.lang] || content.hi;
const B = import.meta.env.BASE_URL;
// every image is optional: a missing file just removes its layer
const img = (name, cls = "") => `<img class="${cls}" src="${B}img/${name}.webp" alt="" decoding="async" onerror="this.remove()">`;
// music button: solid musical-note icon (Heroicons); the "on" class (set while playing) drives the ring pulse
const NOTE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.952 1.651a.75.75 0 0 1 .298.599V16.303a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.403-4.909l2.311-.66a1.5 1.5 0 0 0 1.088-1.442V6.994l-9 2.572v9.737a3 3 0 0 1-2.176 2.884l-1.32.377a2.553 2.553 0 1 1-1.402-4.909l2.31-.66a1.5 1.5 0 0 0 1.088-1.442V5.25a.75.75 0 0 1 .544-.721l10.5-3a.75.75 0 0 1 .658.122Z"/></svg>`;
const PIN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/><path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1 1 15 0Z"/></svg>`;
const CHEV = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8.25 4.5 7.5 7.5-7.5 7.5"/></svg>`;
const dirBtn = `<a class="dir" href="${mapsUrl}" target="_blank" rel="noopener">${PIN}<span>${c.directions}</span>${CHEV}</a>`;
const mono = `<div class="mono">${couple.mono.replace(" ", "<i>·</i>")}</div>`;
const leaves = ["tl", "tr", "bl", "br"].map((p) => img("foliage", `fl ${p}`)).join("");
const pond = `<div class="pond">${img("lotus-pond")}<i class="shine"></i></div>`;
const flies = `<div class="ff">${Array.from({ length: 10 }, (_, i) => `<i style="left:${(i * 37 + 8) % 96}%;top:${(i * 53 + 12) % 80}%;animation-delay:${-i * 1.3}s,${-i * 0.7}s"></i>`).join("")}</div>`;
const leavesTop = ["tl", "tr"].map((p) => img("foliage", `fl ${p}`)).join("");
const sec = (cls, inner, deco = leaves) => `<section class="sec ${cls}">${deco}<div class="in">${inner}</div></section>`;

document.title = c.title;

document.getElementById("app").innerHTML = `
<div class="gate">
  <div class="door lf">${img("foliage", "fl tl")}${img("foliage", "fl bl")}</div>
  <div class="door rt">${img("foliage", "fl tr")}${img("foliage", "fl br")}</div>
  <button class="open" type="button">
    ${img("emblem", "g-emblem")}
    <span class="script nm"><i>${c.bride}</i><b>&amp;</b><i>${c.groom}</i></span>
    <span class="bar"><b></b></span>
    <span class="cap gold">${c.tap}</span>
  </button>
</div>

<section class="sec scene s1">
  ${img("arch", "arch mid")}${img("bells", "bells mid sway")}
  <div class="in">
    ${img("emblem", "emblem")}
    <p class="ganesh">${c.ganesh}</p>
    <h1 class="names nm"><i>${c.bride}</i><b>&amp;</b><i>${c.groom}</i></h1>
    <hr class="rule"><p class="cap">${c.date}</p>
  </div>
  ${img("elephant", "ele lf")}${img("elephant", "ele rt")}${pond}
  <p class="scroll">⌄</p>
</section>

${sec("bless scene", `
  <p class="cap gold r">${c.blessKicker}</p>
  <h3 class="script r">${c.blessTitle}</h3>
  <div class="rk r">${img("radha-krishna")}</div>
  <p class="r bless-sub">${c.blessText}</p>`, img("bells-gold", "bells mid sway") + img("cows-b", "cows") + flies)}

${sec("fest", `
  <h3 class="cap title r">${c.festTitle}</h3><hr class="rule">
  ${c.days.map((d, di) => `<div class="day">
    <p class="cap gold r">${d}</p>
    <div class="grid">${c.events.map((e, i) => (eventMeta[i].day === di ? `
      <div class="ev r${eventMeta[i].key ? " key" : ""}">
        <h4 class="script">${e.n}</h4><p class="cap small">${e.t}</p>
        <button class="ical" type="button" data-i="${i}">＋ ${c.addCal}</button>
      </div>` : "")).join("")}
    </div></div>`).join("")}
  <div class="vbox r"><p class="cap gold">${c.venue}</p><h4 class="script sm">${c.venueName}</h4><p class="cap small">${c.venueAddr}</p>${dirBtn}</div>`)}

${"" && sec("inv", `
  ${img("morpankh", "mor r")}
  <p class="cap gold r">${c.ganesh}</p>
  <p class="dear r">${c.dear}</p>
  <p class="r">${c.inviteText}</p>
  <p class="cap small r">${c.honourB}</p>
  <div class="pair">
    <div class="p r"><h2 class="script">${c.bride}</h2><p class="cap small">${c.brideOf}</p></div>
    ${img("couple", "couple r")}
    <div class="p r"><h2 class="script">${c.groom}</h2><p class="cap small">${c.groomOf}</p></div>
  </div>
  <p class="r">${c.joyful}</p>`)}

${sec("note", `
  <p class="cap gold r">${c.gratitude}</p>
  <h3 class="script r">${c.noteTitle}</h3>
  <p class="r">${c.note.join("<br>")}</p>
  ${c.elders.length ? `<hr class="rule"><p class="cap small r">${c.eldersTitle}</p><p class="cap small dim r">${c.elders.join("<br>")}</p>` : ""}`, leaves + img("cows-a", "cows"))}

${sec("join scene night", `
  <p class="cap gold r">${c.joinUs}</p>
  ${c.welcomers.length ? `<h3 class="script r">${c.welcome}</h3><p class="cap small dim r">${c.welcomers.join("<br>")}</p><hr class="rule"><p class="cap gold r">${c.venue}</p>` : ""}
  <h4 class="script sm r">${c.venueName}</h4>
  <p class="cap small r">${c.venueAddr}</p>
  <div class="r">${dirBtn}</div>`,
  img("lotus-buds", "buds mid sway") + img("dome", "dome lf") + img("dome", "dome rt") + img("elephant", "ele big mid") + pond + flies)}

${sec("thanks night", `
  ${mono}
  <h3 class="script r">${c.thanks}</h3>
  <p class="cap gold r">${c.aavjo}</p>
  ${c.thanksText.map((t) => `<p class="r">${t}</p>`).join("")}
  <h2 class="script r">${c.family[0]}<br>${c.family[1]}</h2>`, leavesTop + flies + img("raas-arc", "raasb"))}

<footer class="foot night">
  <p>${c.credit.replace("{heart}", '<svg class="heart" viewBox="0 0 24 24" aria-label="love"><path fill="currentColor" d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z"/></svg>').replace("{brand}", '<a href="https://aaiyeji.in" target="_blank" rel="noopener"><b>aaiyeji.in</b></a>')}</p>
  <a class="switch" href="${c.other.href}">${c.other.label}</a>
</footer>

<button class="fab mute" aria-label="${c.music}" hidden>${NOTE}</button>
<audio preload="auto"><source src="${B}audio/music.m4a" type="audio/mp4"><source src="${B}audio/music.mp3" type="audio/mpeg"></audio>
<div class="petals" aria-hidden="true">${Array.from({ length: 22 }, (_, i) => {
  const k = "abc"[i % 3], pink = i % 4 === 3;
  return `<i class="${k}" style="left:${(i * 47) % 100}%;animation-delay:${-(i * 1.9) % 14}s;animation-duration:${k === "a" ? 16 : k === "b" ? 11 : 8}s${pink ? ";background:linear-gradient(135deg,#F4BDBD,#D98391)" : ""}"></i>`;
}).join("")}</div>
`;

// loader: gate stays disabled until every image + font is ready (max 8s), progress bar fills meanwhile
const gate = document.querySelector(".gate");
const srcs = [...new Set([...document.images].map((i) => i.src))];
let done = 0;
const bump = () => gate.style.setProperty("--p", Math.min(1, ++done / (srcs.length + 1)));
Promise.race([
  Promise.all([...srcs.map((s) => { const i = new Image(); i.src = s; return i.decode().catch(() => {}).then(bump); }), document.fonts.ready.then(bump)]),
  new Promise((r) => setTimeout(r, 8000)),
]).then(() => gate.classList.add("ready"));

// add-to-calendar: builds a tiny .ics on tap (works on iOS, Android, desktop)
const z = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
const esc = (s) => s.replace(/[,;]/g, "\\$&");
document.querySelectorAll(".ical").forEach((b) => (b.onclick = () => {
  const i = +b.dataset.i, m = eventMeta[i], s = new Date(m.start), e = new Date(+s + m.dur * 36e5);
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//wedding-invite//EN", "BEGIN:VEVENT", `UID:${i}-${m.start}@invite`, `DTSTAMP:${z(new Date())}`,
    `DTSTART:${z(s)}`, `DTEND:${z(e)}`, `SUMMARY:${esc(`${c.events[i].n} · ${c.bride} & ${c.groom}`)}`, `LOCATION:${esc(`${c.venueName}, ${c.venueAddr}`)}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([ics], { type: "text/calendar" })), download: `event-${i + 1}.ics` });
  a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}));

// opening gate: one tap opens the doors, starts the music, unlocks scrolling
document.body.style.overflow = "hidden";
gate.querySelector(".open").onclick = () => {
  if (!gate.classList.contains("ready")) return;
  scrollTo({ top: 0, behavior: "instant" });
  gate.classList.add("opening");
  document.body.classList.add("opened");
  playMusic();
  setTimeout(() => { gate.remove(); document.body.style.overflow = ""; scrollTo({ top: 0, behavior: "instant" }); }, 1300);
};

// scroll reveal
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in-view"), io.unobserve(e.target))), { threshold: 0.2 });
document.querySelectorAll(".r,.sec").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 90}ms`; io.observe(el); });

// music: preloaded behind the gate, fades in on the first tap; the button only shows if a music file exists
const audio = document.querySelector("audio"), btn = document.querySelector(".mute");
const fadeTo = (v, ms = 1600) => {
  clearInterval(audio._f);
  const s = audio.volume, t0 = performance.now();
  audio._f = setInterval(() => {
    const k = Math.min(1, (performance.now() - t0) / ms);
    audio.volume = s + (v - s) * k;
    if (k >= 1) { clearInterval(audio._f); if (!v) audio.pause(); }
  }, 50);
};
function playMusic() { audio.volume = 0; audio.play().then(() => fadeTo(0.75)).catch(() => {}); }
audio.addEventListener("loadedmetadata", () => (btn.hidden = false), { once: true });
audio.load();
btn.onclick = () => (audio.paused ? playMusic() : fadeTo(0, 700));
// the clip is short, so each repeat breathes: fade down near the end, restart quietly, fade back up (no hard loop click)
audio.addEventListener("timeupdate", () => {
  if (!audio.paused && audio.duration && audio.duration - audio.currentTime < 1.4 && !audio._ending) { audio._ending = true; fadeTo(0.15, 1200); }
});
audio.addEventListener("ended", () => { audio._ending = false; audio.currentTime = 0; audio.volume = 0.15; audio.play().then(() => fadeTo(0.75, 1400)).catch(() => {}); });
audio.onplay = () => btn.classList.add("on");
audio.onpause = () => btn.classList.remove("on");
// pause when the tab is hidden, resume when it comes back
document.addEventListener("visibilitychange", () => {
  if (document.hidden && !audio.paused) { audio._resume = true; audio.pause(); }
  else if (!document.hidden && audio._resume) { audio._resume = false; audio.play().catch(() => {}); }
});
