// The invite's whole behaviour, on the static markup in index.html.
import { C } from './content.js';

const B = import.meta.env.BASE_URL;

window.C = C;
document.body.classList.add("locked");
const __timers = [], __ints = [], __ls = [], __cl = [];
const setTimeout = (f, ms) => { const id = window.setTimeout(f, ms); __timers.push(id); return id; };
const setInterval = (f, ms) => { const id = window.setInterval(f, ms); __ints.push(id); return id; };
const addEventListener = (t, f, o) => { window.addEventListener(t, f, o); __ls.push([t, f, o]); };

// always start at the top: never restore the scroll position from an earlier visit
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
scrollTo(0, 0);
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const body = document.body, intro = $('#intro'), audio = $('#audio'), musicBtn = $('#music');
const hideScrollHint = () => {
  if (scrollY > 0) {
    body.classList.add('scrolled');
    removeEventListener('scroll', hideScrollHint);
  }
};
addEventListener('scroll', hideScrollHint, { passive: true });

// scroll reveal
const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { rootMargin: '0px 0px 12% 0px' });
__cl.push(() => io.disconnect());
const watch = (els) => els.forEach((el) => io.observe(el));

// language comes from the link: /en (or ?lang=en) is English, everything else Hindi
let lang = /\/en\/?$/.test(location.pathname) ? 'en' : new URLSearchParams(location.search).get('lang');
function setLang(l) {
  lang = l === 'en' ? 'en' : 'hi';
  const t = C[lang];
  document.documentElement.lang = lang;
  $$('[data-k]').forEach((el) => (el.textContent = t[el.dataset.k] ?? ''));
  $$('.h').forEach((el) => (el.innerHTML = el.textContent.split(' ').map((w, i) => `<span class="wd" style="--i:${i}">${w}</span>`).join(' ')));
  $$('[data-ph]').forEach((el) => (el.placeholder = t[el.dataset.ph] ?? ''));
  // one jharokha card per celebration: name, arch-topped picture, then When | Where
  // one venue for every function: the venue section shows it, so the carriages leave it out
  const where = (k) => t[k][4] + '|' + t[k][5], oneVenue = C.events.every((e) => where(e.key) === where(C.events[0].key));
  const [, , , , vPlace, vAddr] = t[C.events[0].key];
  $('#vName').textContent = vPlace; $('#vAddr').textContent = vAddr; $('#mapBtn').href = C.venueMap;
  $('#events').innerHTML = `<header class="sec-head"><p class="eyebrow rv">${t.celebE}</p><h2 class="h rv">${t.celebH}</h2><div class="orn rv" aria-hidden="true"></div></header>` + C.events.map(({ key, img, map }, i) => {
    const [name, day, date, time, place, addr] = t[key];
    // the wedding itself: its own painted card (no carriage), a warm glow behind it, rose petals drifting down over it
    const wed = key === 'shaadi' ? `<i class="halo" aria-hidden="true"></i>` + Array.from({ length: 9 }, (_, j) =>
      `<i class="wp" aria-hidden="true" style="left:${8 + j * 10 + Math.random() * 6}%;--d:${-Math.random() * 7}s;--t:${6 + Math.random() * 3}s;--x:${Math.random() * 40 - 20}px"></i>`).join('') : '';
    return `<article class="ev${i % 2 ? ' flip' : ''}${wed ? ' wed' : ''}">${wed}<div>
      ${img ? `<img class="fn" src="${img}" loading="lazy" decoding="async" alt="" onerror="this.style.visibility='hidden'">` : ''}
      <h3>${name}</h3><div class="orn" aria-hidden="true"></div>
      <p class="ev-date">${date}</p><p class="ev-day">${day}${time ? (wed ? '<br>' : ' · ') + time : ''}</p>${wed ? '<div class="orn end" aria-hidden="true"></div>' : ''}
      ${oneVenue ? '' : `<p class="ev-place"><b>${place}</b><br>${addr}</p>`}
      ${map ? `<a class="btn pill-btn" href="${map}" target="_blank" rel="noopener">${t.map}</a>` : ''}</div></article>`;
  }).join('');
  watch($$('#events .rv, #events .ev'));
}

// ---------------- intro ----------------
// the petal shower (style.css): 24 real rose petals in one sprite (prep.py). 60 pour down once when the hero shows,
// 30 keep falling gently after; each flutters down slowly, swaying and tumbling in 3D
const R = (a, b) => a + Math.random() * (b - a);
$('#petals').innerHTML = Array.from({ length: 90 }, (_, j) => {
  const k = Math.floor(Math.random() * 24), burst = j < 60;
  return `<i style="left:${R(1, 97).toFixed(1)}%;--d:${(burst ? R(0, 1.4) : R(1.5, 12)).toFixed(2)}s;--n:${burst ? 1 : 'infinite'};` +
    `--t:${R(6, 9.5).toFixed(2)}s;--s:${R(14, 24).toFixed(0)}px;--dx:${R(16, 44).toFixed(0)}px;--sw:${R(1.2, 2.4).toFixed(2)}s;` +
    `--r:${R(0, 360).toFixed(0)}deg;--bx:${k % 6 * 20}%;--by:${(Math.floor(k / 6) * 100 / 3).toFixed(3)}%"><b></b></i>`;
}).join('');

// timeline (t=0 at tap), copied from the reel: seam light 0-.4s, doors swing in .3-2.4s while the camera pushes in,
// camera flies through the passage 2.2-3.9s, the hero takes over at 4.2s
const T = [], at = (ms, fn) => T.push(setTimeout(fn, ms));
function unlock() { scrollTo(0, 0); intro.classList.add('done'); body.classList.remove('locked'); }
function syncMusicButton() {
  const playing = !audio.paused;
  musicBtn.classList.toggle('off', !playing);
  musicBtn.setAttribute('aria-label', playing ? 'Pause wedding music' : 'Play wedding music');
  musicBtn.setAttribute('aria-pressed', String(playing));
}
let started = false;
function open() {
  if (started) return; started = true;
  body.classList.add('opening');           // shows the rest of the page (hidden until now, see style.css)
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; paintCover();   // the heart had no size while hidden
  audio.currentTime = 0;
  audio.play().catch((error) => console.error('Unable to start wedding music.', error));
  at(4200, () => body.classList.add('go'));
  at(6000, warmImages);
  at(4300, () => { unlock(); musicBtn.hidden = !audio.getAttribute('src'); syncMusicButton(); });   // no song file = no dead music button
}
const warm = [];
function warmImages() {
  const urls = new Set();
  for (const sh of document.styleSheets) {
    let rules; try { rules = sh.cssRules; } catch { continue; }
    const walk = (rs) => { for (const r of rs) { if (r.cssRules) walk(r.cssRules); const m = r.cssText && r.cssText.match(/url\("?([^")]+\.webp)"?\)/g); if (m) m.forEach((u) => urls.add(u.replace(/^url\("?|"?\)$/g, ''))); } };
    walk(rules);
  }
  $$('img[src]').forEach((i) => urls.add(i.getAttribute('src')));
  // event card art (carriages, mandap) first so the vivah card is ready when reached; phones skip the desktop -wide art
  const wide = matchMedia('(min-width:1024px) and (min-aspect-ratio:1/1)').matches;
  const q = [...urls].filter((u) => wide || !/-wide\.webp$/.test(u)).sort((a, b) => /carriage|fn-/.test(b) - /carriage|fn-/.test(a)), idle = window.requestIdleCallback || ((f) => setTimeout(f, 50));
  const next = () => { const u = q.shift(); if (!u) return; const i = new Image(); i.src = u; warm.push(i); i.decode().catch(() => {}).finally(() => idle(next)); };
  next(); next();
}
intro.addEventListener('click', () => intro.classList.contains('ready') && open());
{
  const sfx = matchMedia('(min-width: 1024px) and (min-aspect-ratio: 1/1)').matches ? '-wide' : '';
  const load = ['gate-outer', 'doors', 'garden'].map((n) => { const i = new Image(); i.src = `${B}img/${n}${sfx}.webp`; return i.decode().catch(() => {}); });
  for (const n of ['tutari', 'hero-logo']) { const t = new Image(); t.src = `${B}img/${n}.webp`; load.push(t.decode().catch(() => {})); }
  // every face the page uses, Latin and Devanagari both, so no text ever redraws in a late font
  for (const f of ['400', '500', '600', 'italic 400', 'italic 500'].map((w) => `${w} 1em "Cormorant Garamond"`)
    .concat('400 1em "Great Vibes"', '400 1em "Tiro Devanagari Hindi"', 'italic 400 1em "Tiro Devanagari Hindi"'))
    load.push(document.fonts.load(f, 'Aa अआ').catch(() => {}));
  Promise.race([Promise.all(load), new Promise((r) => setTimeout(r, 8000))]).then(() => intro.classList.add('ready'));
}
musicBtn.onclick = () => {
  if (audio.paused) audio.play().catch((error) => console.error('Unable to play wedding music.', error));
  else audio.pause();
};
audio.addEventListener('pause', syncMusicButton);
audio.addEventListener('play', syncMusicButton);

// missing illustrations just disappear until the art arrives
$$('main img').forEach((i) => (i.onerror = () => (i.style.visibility = 'hidden')));

// ---------------- scratch to reveal ----------------
const heart = $('#heart'), cv = $('#scratch'), ctx = cv.getContext('2d');
function paintCover() {
  const r = window.devicePixelRatio || 1, w = heart.clientWidth, h = heart.clientHeight;
  cv.width = w * r; cv.height = h * r; ctx.scale(r, r);
  const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#8e3442'); g.addColorStop(0.5, '#6e1f2e'); g.addColorStop(1, '#4e1420');
  ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < Math.round(w * h / 120); i++) { ctx.fillStyle = `rgba(255,250,230,${Math.random() * 0.7})`; ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 1.3, 0, 7); ctx.fill(); }
  ctx.strokeStyle = 'rgba(255,252,240,0.9)'; ctx.lineWidth = 1.2;          // a few four-point sparkles
  for (let i = 0; i < 9; i++) {
    const x = w * (0.18 + Math.random() * 0.64), y = h * (0.12 + Math.random() * 0.6), s = 3 + Math.random() * 4;
    ctx.beginPath(); ctx.moveTo(x - s, y); ctx.lineTo(x + s, y); ctx.moveTo(x, y - s); ctx.lineTo(x, y + s); ctx.stroke();
  }
  ctx.globalCompositeOperation = 'destination-out'; ctx.lineCap = ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(38, w * 0.13);
}
paintCover();
heart.insertAdjacentHTML('beforeend', '<i class="sheen" aria-hidden="true"></i>' + Array.from({ length: 12 }, () =>
  `<i class="tw" aria-hidden="true" style="left:${20 + Math.random() * 56}%;top:${14 + Math.random() * 50}%;--s:${8 + Math.random() * 10}px;animation-delay:${-Math.random() * 2.4}s"></i>`).join(''));
let coverW = innerWidth;
addEventListener('resize', () => { if (innerWidth === coverW) return; coverW = innerWidth; if (!revealed) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; paintCover(); } });
// the canvas is the heart's bounding box and the heart fills ~70% of it, so 0.21 of the box ≈ 30% of the heart
const REVEAL_AT = 0.21;
let last = null, strokes = 0, revealed = false;
const pos = (e) => { const b = cv.getBoundingClientRect(), k = cv.clientWidth / b.width; return [(e.clientX - b.left) * k, (e.clientY - b.top) * k]; };
function scratch(e) {
  if (!last || revealed) return;
  const p = pos(e); ctx.beginPath(); ctx.moveTo(...last); ctx.lineTo(...p); ctx.stroke(); last = p;
  if (++strokes % 5 === 0 && cleared() > REVEAL_AT) reveal();
}
function cleared() {        // sample a grid of pixels: share that is already transparent
  const d = ctx.getImageData(0, 0, cv.width, cv.height).data; let n = 0, k = 0;
  for (let i = 3; i < d.length; i += 4 * 37) { k++; if (d[i] === 0) n++; }
  return n / k;
}
function reveal() {
  revealed = true; heart.classList.add('done'); $('#saveDate').hidden = false;
  const cols = ['#6e1f2e', '#e3c98a', '#fff', '#c9a24a', '#a3263a'];
  heart.insertAdjacentHTML('beforeend', Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2, d = 90 + Math.random() * 90;
    return `<i class="burst" style="--c:${cols[i % 5]};--x:${Math.cos(a) * d}px;--y:${Math.sin(a) * d}px;--r:${Math.random() * 540}deg"></i>`;
  }).join(''));
  setTimeout(() => $$('.burst').forEach((b) => b.remove()), 1600);
}
heart.addEventListener('pointerdown', (e) => { if (revealed) return; last = pos(e); heart.setPointerCapture(e.pointerId); scratch(e); });
heart.addEventListener('pointermove', scratch);
['pointerup', 'pointercancel'].forEach((ev) => heart.addEventListener(ev, () => { last = null; if (!revealed && cleared() > REVEAL_AT) reveal(); }));

// "Add to calendar": a tiny .ics built on the spot
$('#saveDate').onclick = () => {
  const s = new Date(C.shaadi), e = new Date(s.getTime() + 5 * 3600e3), f = (d) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const t = C[lang], ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//shaadi//EN', 'BEGIN:VEVENT', `UID:${f(s)}@pruthviraj-tejal`,
    `DTSTAMP:${f(new Date())}`, `DTSTART:${f(s)}`, `DTEND:${f(e)}`, `SUMMARY:${t.n1} & ${t.n2} · ${t.shubh}`, `LOCATION:${t.venue}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'pruthviraj-tejal-shaadi.ics'; a.click();
};

// ---------------- countdown ----------------
const cd = $$('#cd b'), target = new Date(C.shaadi).getTime();
function tick() {
  const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
  [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach((n, i) => (cd[i].textContent = String(n).padStart(2, '0')));
}
tick(); setInterval(tick, 1000);

// ---------------- glimpses ----------------
// glimpses: one polaroid at a time over two tilted ones, arrows + swipe; always opens on photo 1 and only
// auto-advances while the stack is on screen (it used to run from page load and be on photo 6 by the time you got there)
const P = C.photos.map((p) => (typeof p === 'string' ? { src: p } : p));
$('#shots').innerHTML = P.map((p) => `<div class="shot"><img class="bg" src="${p.src}" alt="" loading="lazy" decoding="async"><img class="fg" src="${p.src}" alt="" loading="lazy" decoding="async"></div>`).join('');
{
  const shots = $$('#shots .shot'), st = $('#stack'), front = $('.pol.front'); let cur = 0, timer, onScreen = false;
  const auto = () => { clearInterval(timer); if (onScreen) timer = setInterval(() => show(cur + 1), 5000); };
  const show = (n, dir = 1) => {
    cur = (n + P.length) % P.length;
    shots.forEach((el, i) => { el.classList.toggle('on', i === cur); el.style.setProperty('--dir', dir); });
    $('#scount').textContent = `${cur + 1} / ${P.length}`;
    $('#pcap').textContent = P[cur][lang] || '';
    front.classList.toggle('flip', false); void front.offsetWidth; front.classList.toggle('flip', true);
    auto();
  };
  $('.sbtn.prev').onclick = () => show(cur - 1, -1); $('.sbtn.next').onclick = () => show(cur + 1);
  let x0 = null;
  st.addEventListener('pointerdown', (e) => (x0 = e.clientX));
  st.addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 40) show(cur + (e.clientX < x0 ? 1 : -1), e.clientX < x0 ? 1 : -1); x0 = null; });
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; if (onScreen) st.classList.add('open'); auto(); }, { threshold: 0.4 }).observe(st);
  show(0);
}

setLang(lang);

// ponytail: visual lock only, the details are still in the page source. Real payment + server check if that matters
if (C.paywall) { body.classList.add('paywalled'); $('#pay').hidden = false; $('#events').inert = true; }

// the lace mask needs the events' place on the page (main.js sets it whenever the page changes size)
const lace = $('.lace'), evs = $('#events');
const layLace = () => {
  if (!lace.clientWidth) return;   // hidden until the doors open; the ResizeObserver calls again once shown
  const t = lace.getBoundingClientRect().top, e = evs.getBoundingClientRect();
  for (const [k, v] of [['--ev', e.top], ['--ee', e.bottom]]) lace.style.setProperty(k, v - t + 'px');
};
new ResizeObserver(layLace).observe($('.stage'));   // fires on real size changes only, not on the address bar
watch($$('.rv:not(#events .rv)'));

