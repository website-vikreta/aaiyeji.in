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
    // the wedding itself: a warm glow behind the carriage, rose petals drifting down over it, a garland across its arch
    const wed = key === 'shaadi' ? `<i class="halo" aria-hidden="true"></i>` + Array.from({ length: 9 }, (_, j) =>
      `<i class="wp" aria-hidden="true" style="left:${8 + j * 10 + Math.random() * 6}%;--d:${-Math.random() * 7}s;--t:${6 + Math.random() * 3}s;--x:${Math.random() * 40 - 20}px"></i>`).join('') : '';
    return `<article class="ev${i % 2 ? ' flip' : ''}${wed ? ' wed' : ''}">${wed}<div>
      ${wed ? `<img class="garland" src="${B}img/wed-garland.webp" loading="lazy" decoding="async" alt="" onerror="this.style.display='none'">` : ''}
      <img class="fn" src="${img}" loading="lazy" decoding="async" alt="" onerror="this.style.visibility='hidden'">
      <h3>${name}</h3><div class="orn" aria-hidden="true"></div>
      <p class="ev-date">${date}</p><p class="ev-day">${day}${time ? ' · ' + time : ''}</p>
      ${oneVenue ? '' : `<p class="ev-place"><b>${place}</b><br>${addr}</p>`}
      ${map ? `<a class="btn pill-btn" href="${map}" target="_blank" rel="noopener">${t.map}</a>` : ''}</div></article>`;
  }).join('');
  watch($$('#events .rv, #events .ev'));
}

// ---------------- intro ----------------
// rose petals over the garden: each falls at its own pace and sways its own way
$('#petals').innerHTML = Array.from({ length: 14 }, () =>
  `<i style="left:${Math.random() * 100}%;--s:${8 + Math.random() * 6}px;--dx:${Math.random() * 80 - 40}px;--t:${11 + Math.random() * 8}s;animation-delay:${-Math.random() * 18}s"></i>`).join('');

// timeline (t=0 at tap), copied from the reel: seam light 0-.4s, doors swing in .3-2.4s while the camera pushes in,
// camera flies through the passage 2.2-3.9s, names write from 4.2s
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
  const q = [...urls], idle = window.requestIdleCallback || ((f) => setTimeout(f, 50));
  const next = () => { const u = q.shift(); if (!u) return; const i = new Image(); i.src = u; warm.push(i); i.decode().catch(() => {}).finally(() => idle(next)); };
  next(); next();
}
intro.addEventListener('click', () => intro.classList.contains('ready') && open());
{
  const sfx = matchMedia('(min-width: 1024px) and (min-aspect-ratio: 1/1)').matches ? '-wide' : '';
  const load = ['gate-outer', 'doors', 'gate-inner', 'garden'].map((n) => { const i = new Image(); i.src = `${B}img/${n}${sfx}.webp`; return i.decode().catch(() => {}); });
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

// ---------------- moments ----------------
// heart collage (same shape as the Jitesh & Khushbu invite) on a 625x556 board: [x, y, w, h]; C.collage fills it in
// this order, an empty slot stays a grey block
const COLLAGE = [[70, 0, 97, 81], [175, 40, 96, 71], [354, 40, 97, 71], [459, 0, 97, 81], [0, 90, 165, 130], [459, 90, 166, 130],
  [48, 229, 118, 148], [459, 229, 118, 148], [175, 120, 276, 336], [259, 465, 107, 91]];
$('#collage').innerHTML = COLLAGE.map(([x, y, w, h], i) => `<div class="cph" style="left:${x / 6.25}%;top:${y / 5.56}%;width:${w / 6.25}%;height:${h / 5.56}%">${
  C.collage[i] ? `<img src="${C.collage[i]}" alt="" loading="lazy" decoding="async">` : ''}</div>`).join('');

// glimpses: one polaroid at a time over two tilted ones, arrows + swipe + auto-advance; no photos yet = grey polaroids
const GLIMPSE_SLOTS = 10;
const P = C.photos.length ? C.photos.map((p) => (typeof p === 'string' ? { src: p } : p)) : Array.from({ length: GLIMPSE_SLOTS }, () => ({}));
$('#shots').innerHTML = P.map((p) => `<div class="shot">${p.src ? `<img src="${p.src}" alt="" loading="lazy" decoding="async">` : ''}</div>`).join('');
{
  const shots = $$('#shots .shot'); let cur = 0, timer;
  const show = (n, dir = 1) => {
    cur = (n + P.length) % P.length;
    shots.forEach((el, i) => { el.classList.toggle('on', i === cur); el.style.setProperty('--dir', dir); });
    $('#scount').textContent = `${cur + 1} / ${P.length}`;
    $('#pcap').textContent = P[cur][lang] || '';
    clearInterval(timer); timer = setInterval(() => show(cur + 1), 5000);
  };
  $('.sbtn.prev').onclick = () => show(cur - 1, -1); $('.sbtn.next').onclick = () => show(cur + 1);
  let x0 = null; const st = $('#stack');
  st.addEventListener('pointerdown', (e) => (x0 = e.clientX));
  st.addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 40) show(cur + (e.clientX < x0 ? 1 : -1), e.clientX < x0 ? 1 : -1); x0 = null; });
  show(0);
}

setLang(lang);

// background film: tiled behind the mirror (our story) section only, scrolling with the page.
// Desktop gets the wide cut across the whole window, phones the tall cut; a tile loads and plays only near the screen.
const tiles = $('#bgtiles'), stage = $('.stage'), still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const cut = matchMedia('(min-width: 900px)').matches ? 'desk' : 'mob', ar = cut === 'desk' ? 1280 / 720 : 720 / 1280;
tiles.style.setProperty('--ar', ar);
const tileIO = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => {
  if (isIntersecting) { if (!v.src) v.src = `${B}img/page-bg-${cut}.mp4`; if (!still) v.play().catch(() => {}); } else v.pause();
}), { rootMargin: '150% 0px' });
const lace = $('.lace'), evs = $('#events');
const layLace = () => {
  const t = lace.getBoundingClientRect().top, e = evs.getBoundingClientRect(), st = $('#story').getBoundingClientRect();
  for (const [k, v] of [['--ev', e.top], ['--ee', e.bottom], ['--st', st.top], ['--se', st.bottom]]) lace.style.setProperty(k, v - t + 'px');
};
const layTiles = () => {
  if (!tiles.clientWidth) return;   // hidden until the doors open; the ResizeObserver calls again once shown
  layLace();
  const m = $('#story');
  const sTop = stage.getBoundingClientRect().top + scrollY, r = m.getBoundingClientRect();
  const top = r.top + scrollY - 200, h = r.height + 320, n = Math.ceil(h / (tiles.clientWidth / ar));
  tiles.style.top = top + 'px'; tiles.style.height = h + 'px';
  stage.style.setProperty('--cut', top - sTop + 'px'); stage.style.setProperty('--end', top - sTop + h + 'px');
  while (tiles.children.length < n) {
    const v = document.createElement('video');
    v.muted = v.loop = v.playsInline = true; v.preload = 'none'; v.poster = `${B}img/page-bg-${cut}.webp`;
    tiles.append(v); tileIO.observe(v);
  }
};
new ResizeObserver(layTiles).observe(stage);   // fires on real size changes only, not on the address bar
watch($$('.rv:not(#events .rv)'));

