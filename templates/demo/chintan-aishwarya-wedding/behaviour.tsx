// @ts-nocheck
/* eslint-disable */
// Generated from the standalone invite by tools/port-to-aaiyeji.py (kept in the project that built it).
"use client";
import { useEffect, useRef } from "react";
import { bodyHtml } from "./body";
import { C } from "./content";

/** Runs the invite's whole behaviour and returns a cleanup, so React strict mode / unmount leave nothing behind. */
function boot() {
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
  const wa = (text) => window.open(`https://wa.me/${C.whatsapp}?text=${encodeURIComponent(text)}`, '_blank');
  const hideScrollHint = () => {
    if (scrollY > 0) {
      body.classList.add('scrolled');
      removeEventListener('scroll', hideScrollHint);
    }
  };
  addEventListener('scroll', hideScrollHint, { passive: true });

  // scroll reveal
  const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { threshold: 0.2 });
  __cl.push(() => io.disconnect());
  const watch = (els) => els.forEach((el) => io.observe(el));

  // language comes from the link: /en (or ?lang=en) is English, everything else Hindi
  let lang = /\/en\/?$/.test(location.pathname) ? 'en' : new URLSearchParams(location.search).get('lang');
  function setLang(l) {
    lang = l === 'en' ? 'en' : 'hi';
    const t = C[lang];
    document.documentElement.lang = lang;
    $$('[data-k]').forEach((el) => (el.textContent = t[el.dataset.k] ?? ''));
    $$('[data-ph]').forEach((el) => (el.placeholder = t[el.dataset.ph] ?? ''));
    // one arched card per celebration
    $('#events').innerHTML = `<header class="sec-head"><p class="eyebrow rv">${t.celebE}</p><h2 class="script h rv">${t.celebH}</h2><div class="orn rv" aria-hidden="true"></div></header>` + C.events.map(({ key, img, map }) => {
      const [name, day, date, time, place, addr, dress] = t[key];
      return `<article class="frame c ev">
        <img class="fn rv" src="${img}" alt="" onerror="this.style.visibility='hidden'"><div class="rv">
        <h3>${name}</h3><p class="eyebrow">${day}</p><p class="when">${date} · ${time}</p>
        <p class="place">${place}</p><p class="small">${addr}</p>
        <dl><dt>${t.dress}</dt><dd>${dress}</dd></dl>
        ${map ? `<a class="btn pill-btn" href="${map}" target="_blank" rel="noopener">${t.map}</a>` : ''}</div></article>`;
    }).join('');
    $$('#events .frame').forEach((f) => f.insertAdjacentHTML('beforeend', '<i class="crest-b" aria-hidden="true"></i>'));
    watch($$('#events .rv'));
  }

  // ---------------- intro ----------------
  // tied-back frame + valance live in the hero; the intro's curtain reuses the valance so it never jumps
  $('#hero').insertAdjacentHTML('beforeend', '<div class="tied"></div><div class="valance"></div>');
  const door = new Image(); door.onload = () => $('#doors').classList.add('art'); door.src = '/invite/chintan-aishwarya-wedding/img/doors.webp';
  $('#petals').innerHTML = Array.from({ length: 12 }, () =>
    `<i style="left:${Math.random() * 100}%;--dx:${Math.random() * 120 - 60}px;animation-duration:${10 + Math.random() * 8}s;animation-delay:${-Math.random() * 14}s;transform:scale(${0.6 + Math.random() * 0.6})"></i>`).join('');

  // ---------------- curtain: real gathering ----------------
  // Each horizontal strip of the closed curtain is squeezed toward its side by a different amount:
  // most at the tie-back, less at the rod, flaring again to the floor. The tie-back region leads,
  // the rest follows smoothly, and cached edge-shadow sprites keep mobile silky smooth.
  const dr = $('#drape'), g = dr.getContext('2d'), cimg = new Image();
  // prof: width the gathered fabric keeps at 21 heights (fraction of its half), measured from the tied-back art
  // so the last frame lands on that art and the cross-fade is seamless
  const ART = {
    src: '/invite/chintan-aishwarya-wedding/img/curtain-panels.webp', w: 704, h: 1520, tie: 0.55,
    prof: [0.609, 0.606, 0.586, 0.561, 0.53, 0.495, 0.453, 0.402, 0.339, 0.262, 0.174, 0.103, 0.118, 0.143, 0.166, 0.191, 0.226, 0.271, 0.29100000000000004, 0.29100000000000004, 0.29100000000000004]
  };
  let art = ART, drawT = 0;
  // pre-built 22x1 edge-shadow sprites (avoids ~1,700 createLinearGradient calls per frame on mobile)
  const makeEdgeShadow = (flip) => {
    const c = document.createElement('canvas'); c.width = 22; c.height = 1;
    const x = c.getContext('2d'), sg = x.createLinearGradient(flip ? 0 : 22, 0, flip ? 22 : 0, 0);
    sg.addColorStop(0, 'rgba(68,45,86,0.22)'); sg.addColorStop(1, 'rgba(68,45,86,0)');
    x.fillStyle = sg; x.fillRect(0, 0, 22, 1); return c;
  };
  const edgeL = makeEdgeShadow(false), edgeR = makeEdgeShadow(true);
  // smooth silk curve: zero-jerk start, fluid glide, long gentle settle
  const ease = (x) => {
    if (x <= 0) return 0; if (x >= 1) return 1;
    const u = Math.pow(x, 0.85);
    return u * u * (3 - 2 * u);
  };
  function drawDrape(t) {
    drawT = t;
    const r = Math.min(window.devicePixelRatio || 1, 1.5), W = dr.clientWidth, H = dr.clientHeight;
    if (!W || !H) return;
    const cw = Math.round(W * r), ch = Math.round(H * r);
    if (dr.width !== cw || dr.height !== ch) { dr.width = cw; dr.height = ch; }
    g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, H);
    if (!cimg.complete || !cimg.naturalWidth) return;
    const s = Math.max(W / art.w, H / art.h), ox = (W - art.w * s) / 2, oy = (H - art.h * s) / 2, half = W / 2;
    const rh = 3, rows = Math.ceil(H / rh), tieY = art.tie * H;
    for (let i = 0; i < rows; i++) {
      const y = i * rh, yc = y + rh / 2, u = (yc / H) * 20, k = Math.min(19, Math.floor(u));
      const shape = art.prof[k] + (art.prof[k + 1] - art.prof[k]) * (u - k);
      const d = (yc - tieY) / H;
      const lag = d < 0 ? Math.min(1, (d / 0.55) ** 2) * 0.08 : Math.min(1, (d / 0.45) ** 2) * 0.22;
      const p = ease((t - lag) / 0.78);
      const keep = 1 - (1 - shape) * p;
      const sy = (y - oy) / s, sh = rh / s + 1 / s;
      for (const side of [0, 1]) {
        const sx = ((side ? half : 0) - ox) / s, sw = half / s, dw = half * keep, dx = side ? W - dw : 0;
        g.drawImage(cimg, sx, sy, sw, sh, dx, y, dw, rh + 0.8);
        if (p > 0) {
          g.fillStyle = `rgba(68,45,86,${0.12 * p * (1 - keep)})`; g.fillRect(dx, y, dw, rh);
          g.globalAlpha = p * (1 - 0.35 * p);
          g.drawImage(side ? edgeR : edgeL, side ? dx : dx + dw - 22, y, 22, rh);
          g.globalAlpha = 1;
        }
      }
    }
  }
  cimg.onload = () => drawDrape(drawT); cimg.src = art.src;
  addEventListener('resize', () => drawDrape(drawT));
  function part(ms = 2400) {
    const t0 = performance.now();
    (function frame(now) { const t = Math.min(1, (now - t0) / ms); drawDrape(t); if (t < 1) requestAnimationFrame(frame); else body.classList.add('tied'); })(t0);
  }

  // timeline (t=0 at tap): light runs along the seam 0-.6s, doors swing .45-2.05s, curtain parts gently from 2.05s, names write from 3.95s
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
    body.classList.add('opening');
    audio.currentTime = 0;
    audio.play().catch((error) => console.error('Unable to start wedding music.', error));
    at(2050, () => { body.classList.add('parting', 'parted'); part(); });
    at(3950, () => body.classList.add('go'));
    at(5150, () => { unlock(); musicBtn.hidden = !audio.getAttribute('src'); syncMusicButton(); });   // no song file = no dead music button
  }
  $('#doors').addEventListener('click', open);
  musicBtn.onclick = () => {
    if (audio.paused) audio.play().catch((error) => console.error('Unable to play wedding music.', error));
    else audio.pause();
  };
  audio.addEventListener('pause', syncMusicButton);
  audio.addEventListener('play', syncMusicButton);

  // ---------------- butterflies ----------------
  // each one flies a fresh wandering path (cubic curves edge to edge), then takes off again on a new one
  const fl = $('#flutter'), R = (a, b) => a + Math.random() * (b - a);
  const bimg = new Image(); bimg.onload = () => $$('.bfly').forEach((b) => b.classList.add('art')); bimg.src = '/invite/chintan-aishwarya-wedding/img/butterfly.webp';
  function launch(el) {
    const W = fl.clientWidth, H = fl.clientHeight, ltr = Math.random() < 0.5, s = parseFloat(el.style.getPropertyValue('--s'));
    const x0 = ltr ? -s * 2 : W + s * 2, x3 = ltr ? W + s * 2 : -s * 2, y0 = R(H * 0.15, H * 0.85), y3 = R(H * 0.1, H * 0.9);
    const pts = [x0, y0, R(W * 0.1, W * 0.5), R(0, H), R(W * 0.4, W * 0.9), R(0, H), (x0 + x3) / 2, R(H * 0.2, H * 0.8)];
    const path = `M${x0},${y0} C${pts[2]},${pts[3]} ${pts[4]},${pts[5]} ${pts[6]},${pts[7]} S${R(W * 0.2, W * 0.8)},${R(0, H)} ${x3},${y3}`;
    el.style.offsetPath = `path('${path}')`;
    el.style.setProperty('--dur', R(14, 22).toFixed(1) + 's');
    el.style.animation = 'none'; void el.offsetWidth; el.style.animation = ''; el.classList.add('on');
  }
  fl.innerHTML = Array.from({ length: 3 }, (_, i) =>
    `<div class="bfly" style="--s:${[42, 32, 36][i]}px;--flap:${[0.2, 0.16, 0.24][i]}s"><div class="wing"><i class="w l"></i><i class="w r"></i></div><i class="body"></i></div>`).join('');
  $$('.bfly').forEach((b, i) => { b.addEventListener('animationend', (e) => e.animationName === 'fly' && launch(b)); setTimeout(() => launch(b), i * 4500); });

  // missing illustrations just disappear until the art arrives
  $$('main img').forEach((i) => (i.onerror = () => (i.style.visibility = 'hidden')));

  // ---------------- scratch to reveal ----------------
  const heart = $('#heart'), cv = $('#scratch'), ctx = cv.getContext('2d');
  function paintCover() {
    const r = window.devicePixelRatio || 1, w = heart.clientWidth, h = heart.clientHeight;
    cv.width = w * r; cv.height = h * r; ctx.scale(r, r);
    const g = ctx.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#a99eb5'); g.addColorStop(0.5, '#9386a0'); g.addColorStop(1, '#a69ab2');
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
  addEventListener('resize', () => { if (!revealed) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; paintCover(); } });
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
    const cols = ['#d5b7f3', '#e9c46a', '#fff', '#b5a6c3', '#e5d3f7'];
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
    const t = C[lang], ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//shaadi//EN', 'BEGIN:VEVENT', `UID:${f(s)}@chintan-aishwarya`,
      `DTSTAMP:${f(new Date())}`, `DTSTART:${f(s)}`, `DTEND:${f(e)}`, `SUMMARY:${t.n1} & ${t.n2} · ${t.shubh}`, `LOCATION:${t.venue}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'chintan-aishwarya-shaadi.ics'; a.click();
  };

  // ---------------- countdown ----------------
  const cd = $$('#cd b'), target = new Date(C.shaadi).getTime();
  function tick() {
    const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach((n, i) => (cd[i].textContent = String(n).padStart(2, '0')));
  }
  tick(); setInterval(tick, 1000);

  // ---------------- moments (only with photos) ----------------
  // photos: { src, en, hi } (caption optional) or just a path; crossfade behind the frame, arrows + swipe + auto-advance
  if (C.photos.length) {
    const P = C.photos.map((p) => (typeof p === 'string' ? { src: p } : p));
    $('#moments').hidden = false;
    $('#slides').innerHTML = P.map((p) => `<img src="${p.src}" alt="" loading="lazy">`).join('');
    $('#dots').innerHTML = P.map(() => '<i></i>').join('');
    const imgs = $$('#slides img'), dots = $$('#dots i'); let cur = 0, timer;
    const show = (n) => {
      cur = (n + P.length) % P.length;
      imgs.forEach((im, i) => im.classList.toggle('on', i === cur)); dots.forEach((d, i) => d.classList.toggle('on', i === cur));
      $('#caption').textContent = P[cur][lang] || '';
      clearInterval(timer); timer = setInterval(() => show(cur + 1), 5000);
    };
    $('.nav.prev').onclick = () => show(cur - 1); $('.nav.next').onclick = () => show(cur + 1);
    let x0 = null; const g = $('.gallery');
    g.addEventListener('pointerdown', (e) => (x0 = e.clientX));
    g.addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 40) show(cur + (e.clientX < x0 ? 1 : -1)); x0 = null; });
    show(0);
  }

  // ---------------- RSVP + blessing via WhatsApp ----------------
  $$('.stepper button').forEach((b) => (b.onclick = () => { const i = b.parentNode.querySelector('input'); i.value = Math.min(20, Math.max(1, +i.value + +b.dataset.step)); }));
  $('#form').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target), t = C[lang];
    wa(`${t.n1} & ${t.n2} · RSVP\n${t.fName}: ${f.get('n')}\n${t.fPhone}: ${f.get('p') || '-'}\n${f.get('a') === 'yes' ? t.fYes : t.fNo}\n${t.fGuests}: ${f.get('g')}\n${f.get('m') || ''}`);
  });

  setLang(lang);
  $$('.frame').forEach((f) => f.insertAdjacentHTML('beforeend', '<i class="crest-b" aria-hidden="true"></i>'));
  watch($$('.rv:not(#events .rv)'));

  return () => {
    __timers.forEach((id) => window.clearTimeout(id));
    __ints.forEach((id) => window.clearInterval(id));
    __ls.forEach(([t, f, o]) => window.removeEventListener(t, f, o));
    __cl.forEach((f) => f());
    try { audio.pause(); } catch (e) {}
    document.body.classList.remove("locked", "opening", "parting", "parted", "go", "tied", "scrolled");
    document.documentElement.classList.remove("wide");
  };
}

export function ChintanAishwaryaInvite() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // fresh DOM on every mount: strict mode mounts twice and the page builds parts of itself in JS
    ref.current.innerHTML = bodyHtml;
    return boot();
  }, []);
  return <div ref={ref} dangerouslySetInnerHTML={{ __html: bodyHtml }} suppressHydrationWarning />;
}
