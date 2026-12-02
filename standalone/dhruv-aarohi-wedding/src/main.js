import "./style.css";
import { content, couple, mapsQuery, weddingDate, eventMeta } from "./content.js";

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
scrollTo({ top: 0, behavior: "instant" });

const c = content[document.documentElement.lang] || content.hi;
const B = import.meta.env.BASE_URL;
// every image is optional: a missing file just removes its layer
const img = (name, cls = "") => `<img class="${cls}" src="${B}img/${name}.webp" alt="" decoding="async" onerror="this.remove()">`;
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
    <span class="script">${c.groom} &amp; ${c.bride}</span>
    <span class="bar"><b></b></span>
    <span class="cap gold">${c.tap}</span>
  </button>
</div>

<section class="sec scene s1">
  ${img("arch", "arch mid")}${img("bells", "bells mid sway")}
  <div class="in">
    ${img("emblem", "emblem")}
    <p class="ganesh">${c.ganesh}</p>
    <h1 class="names">${c.groom} <span>&amp;</span> ${c.bride}</h1>
    <hr class="rule"><p class="cap">${c.date}</p>
    <div class="cd"></div>
  </div>
  ${img("elephant", "ele lf")}${img("elephant", "ele rt")}${pond}
  <p class="scroll">⌄</p>
</section>

${sec("fam scene", `
  <p class="shloka r">${c.shloka.join("<br>")}</p>
  <p class="cap r">${c.together}</p>
  <h2 class="script r">${c.groom}</h2><p class="cap r">${c.weds}</p><h2 class="script r">${c.bride}</h2>
  <p class="cap r">${c.date}</p>
  <p class="cap gold r">${c.hostedBy}</p>
  <p class="r">${c.hosts.join("<br>")}</p>
  <p class="cap small r">${c.venueShort}</p>`,
  img("bells-gold", "bells mid sway") + img("dome", "dome mid") + img("peacocks", "peacocks mid"))}

${sec("bless scene", `
  ${img("morpankh", "mor r")}
  <p class="cap gold r">${c.blessKicker}</p>
  <h3 class="script r">${c.blessTitle}</h3>
  <div class="rk r">${img("radha-krishna")}</div>
  <p class="r bless-sub">${c.blessText}</p>`, leavesTop + img("cows-b", "cows") + flies)}

<section class="band raas">${img("raas-ring", "raas-img")}</section>

${sec("fest", `
  <h3 class="cap title r">${c.festTitle}</h3><hr class="rule">
  <div class="grid">${c.events.map((e, i) => `
    <div class="ev r${e.wide ? " wide" : ""}">
      <h4 class="script">${e.n}</h4><p class="cap small">${e.d}</p>${e.t ? `<p class="cap small">${e.t}</p>` : ""}<p class="x">${e.x}</p>
      <div class="dc" title="${c.dressLabel}">${eventMeta[i].colors.map((k) => `<i style="background:${k}"></i>`).join("")}</div>
      <p class="x dcl">${c.dressLabel}: ${e.dc}</p>
      <button class="ical" type="button" data-i="${i}">＋ ${c.addCal}</button>
    </div>`).join("")}
  </div>`)}

${sec("inv", `
  ${img("morpankh", "mor r")}
  <p class="cap gold r">${c.ganesh}</p>
  <p class="dear r">${c.dear}</p>
  <p class="r">${c.inviteText}</p>
  <p class="cap small r">${c.honourB}</p>
  <div class="pair">
    <div class="p r"><h2 class="script">${c.groom}</h2><p class="cap small">${c.sonOf}</p></div>
    ${mono}
    <div class="p r"><h2 class="script">${c.bride}</h2><p class="cap small">${c.daughterOf}</p></div>
  </div>
  <p class="r">${c.joyful}</p>`)}

${sec("note", `
  <p class="cap gold r">${c.gratitude}</p>
  <h3 class="script r">${c.noteTitle}</h3>
  <p class="r">${c.note.join("<br>")}</p><hr class="rule">
  <p class="cap small r">${c.eldersTitle}</p>
  <p class="cap small dim r">${c.elders.join("<br>")}</p>`, leaves + img("cows-a", "cows"))}

${sec("join scene night", `
  <p class="cap gold r">${c.joinUs}</p>
  <h3 class="script r">${c.welcome}</h3>
  <p class="cap small dim r">${c.welcomers.join("<br>")}</p><hr class="rule">
  <p class="cap gold r">${c.venue}</p>
  <h4 class="script sm r">${c.venueName}</h4>
  <p class="cap small r">${c.venueAddr}</p>
  <a class="dir r" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}" target="_blank" rel="noopener">📍 ${c.directions}</a>`,
  img("lotus-buds", "buds mid sway") + img("dome", "dome lf") + img("dome", "dome rt") + img("elephant", "ele big mid") + pond + flies)}

${sec("thanks night", `
  ${mono}
  <h3 class="script r">${c.thanks}</h3>
  <p class="cap gold r">${c.aavjo}</p>
  ${c.thanksText.map((t) => `<p class="r">${t}</p>`).join("")}
  <h2 class="script r">${c.family[0]}<br>${c.family[1]}</h2>`, leavesTop + flies + img("raas-arc", "raasb"))}

<button class="fab mute" aria-label="${c.music}" hidden>🔇</button>
<audio loop preload="auto"><source src="${B}audio/music.m4a" type="audio/mp4"><source src="${B}audio/music.mp3" type="audio/mpeg"></audio>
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

// countdown (removes itself once the wedding time has passed)
const cd = document.querySelector(".cd");
const tick = () => {
  const s = Math.floor((new Date(weddingDate) - Date.now()) / 1e3);
  if (s < 0) return cd.remove(), clearInterval(iv);
  cd.innerHTML = [s / 86400, (s % 86400) / 3600, (s % 3600) / 60, s % 60]
    .map((n, i) => `<div><b>${String(Math.floor(n)).padStart(2, "0")}</b><span>${c.cd[i]}</span></div>`).join("");
};
const iv = setInterval(tick, 1000);
tick();

// add-to-calendar: builds a tiny .ics on tap (works on iOS, Android, desktop)
const z = (d) => d.toISOString().replace(/[-:]|\.\d{3}/g, "");
const esc = (s) => s.replace(/[,;]/g, "\\$&");
document.querySelectorAll(".ical").forEach((b) => (b.onclick = () => {
  const i = +b.dataset.i, m = eventMeta[i], s = new Date(m.start), e = new Date(+s + m.dur * 36e5);
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//wedding-invite//EN", "BEGIN:VEVENT", `UID:${i}-${m.start}@invite`, `DTSTAMP:${z(new Date())}`,
    `DTSTART:${z(s)}`, `DTEND:${z(e)}`, `SUMMARY:${esc(`${c.events[i].n} · ${c.groom} & ${c.bride}`)}`, `LOCATION:${esc(`${c.venueName}, ${c.venueAddr}`)}`, "END:VEVENT", "END:VCALENDAR"].join("\r\n");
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
document.querySelectorAll(".r,.sec,.band").forEach((el, i) => { el.style.transitionDelay = `${(i % 4) * 90}ms`; io.observe(el); });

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
audio.onplay = () => (btn.textContent = "🔊");
audio.onpause = () => (btn.textContent = "🔇");
// pause when the tab is hidden, resume when it comes back
document.addEventListener("visibilitychange", () => {
  if (document.hidden && !audio.paused) { audio._resume = true; audio.pause(); }
  else if (!document.hidden && audio._resume) { audio._resume = false; audio.play().catch(() => {}); }
});
