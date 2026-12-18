const $ = (id) => document.getElementById(id), root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const marathi = (n) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[d]);

// music: starts with the first tap, stops when the tab is hidden
const song = $('song'), music = $('music');
const play = (on) => { if (on) song.play().catch(() => {}); else song.pause(); };
song.onplay = song.onpause = () => music.setAttribute('aria-pressed', String(!song.paused));
music.onclick = () => play(song.paused);
let wasPlaying = false;
document.addEventListener('visibilitychange', () => { if (document.hidden) { wasPlaying = !song.paused; play(false); } else if (wasPlaying) play(true); });

// petals: only in the opening and when a guest showers them
const c = $('petals'), x = c.getContext('2d'), tint = ['#f57c0a', '#ffb01f', '#d8304e', '#ff951c']; let petals = [], w, h, running = false;
const size = () => { const d = Math.min(2, devicePixelRatio); w = innerWidth; h = innerHeight; c.width = w * d; c.height = h * d; x.setTransform(d, 0, 0, d, 0, 0); };
const petal = (y) => ({ x: Math.random() * w, y, s: 6 + Math.random() * 7, v: 35 + Math.random() * 45, a: Math.random() * 6, r: 0.6 + Math.random() * 1.6, c: tint[Math.floor(Math.random() * 4)] });
let last = 0;
const draw = (t) => {
  const dt = Math.min(0.05, (t - last) / 1000); last = t; x.clearRect(0, 0, w, h);
  petals = petals.filter((p) => {
    p.y += p.v * 4 * dt; p.a += p.r * dt; p.x += Math.sin(p.a) * 22 * dt;
    if (p.y > h + 20) return false;
    x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(p.a * 1.3))); x.fillStyle = p.c; x.beginPath(); x.moveTo(0, -p.s); x.bezierCurveTo(p.s, -p.s * 0.5, p.s * 0.7, p.s, 0, p.s); x.bezierCurveTo(-p.s * 0.7, p.s, -p.s, -p.s * 0.5, 0, -p.s); x.fill(); x.restore();
    return true;
  });
  if (petals.length) requestAnimationFrame(draw); else running = false;
};
const shower = (n) => { for (let i = 0; i < n; i++) petals.push(petal(-20 - Math.random() * h * 0.9)); if (!running) { running = true; last = performance.now(); requestAnimationFrame(draw); } };
size(); addEventListener('resize', size);

// a reload always starts at the top, with the opening
history.scrollRestoration = 'manual'; scrollTo({ top: 0, behavior: 'instant' }); addEventListener('pageshow', (e) => { if (e.persisted) location.reload(); });

// the opening: feathers glide apart, coloured dust gathers into Dhurya, he moves to the top, then flowers, bells and words arrive
const rest = [...document.querySelectorAll('main > section:not(.hero), footer')]; rest.forEach((e) => { e.inert = true; });
const stage = document.querySelector('.stage'), who = document.querySelector('.who'), says = [...document.querySelectorAll('.say')], more = document.querySelector('.more'), pause = (ms) => new Promise((r) => setTimeout(r, calm ? 0 : ms));
says.forEach((s) => { let i = 0; [...s.children].forEach((e) => (e.tagName === 'H1' ? [...e.children] : [e]).forEach((x) => x.style.setProperty('--i', i++))); });
// first screen: shown in one piece as soon as paper, feathers and letters are here
const pic = (src) => { const i = new Image(); i.src = src; return i.decode().catch(() => {}); };
const lit = Promise.race([Promise.all([pic('img/paper-light.webp'), ...[...document.querySelectorAll('.feather')].map((i) => i.decode().catch(() => {})), document.fonts.load('700 20px Laila', 'धु'), document.fonts.load('700 20px Naam', 'चि. धुर्य')]), new Promise((r) => setTimeout(r, 4000))]).then(() => root.classList.add('lit'));
// only then Kanha and his dust, then flowers and bells: on a slow phone they must not hold up the first screen
const late = (i) => { i.src = i.dataset.src; return i.decode().catch(() => {}); };
const ready = lit.then(() => late($('baby'))).then(() => { const draw = calm ? null : birth($('dust'), $('baby')); draw?.(0); return draw; });
const flowers = ready.then(() => Promise.all([...document.querySelectorAll('.deco img')].map(late)));
// then, quietly, the song and everything further down, so nothing appears late while scrolling
flowers.then(async () => {
  song.preload = 'auto'; for (const n of ['wash', 'tile', 'courtyard', 'arch', 'arch-plain', 'meadow', 'rangoli']) await pic(`img/${n}.webp`);
  for (const i of document.querySelectorAll('img[loading=lazy]')) { i.loading = 'eager'; await i.decode().catch(() => {}); }
});
const gather = (draw) => new Promise((done) => {
  const cv = $('dust'); if (!draw) return done();
  cv.style.opacity = 1; const t0 = performance.now(), T = 2000;
  const go = (t) => { const p = Math.min(1, (t - t0) / T); draw(p); if (p > 0.86) done(); if (p < 1) requestAnimationFrame(go); else { cv.style.transition = 'opacity .35s'; cv.style.opacity = 0; } }; requestAnimationFrame(go);
});
// a tap anywhere opens it (the button is there for the keyboard)
document.addEventListener('click', async (e) => {
  if (root.classList.contains('opening') || !root.classList.contains('lit') || e.target.closest('#music')) return;
  play(true); root.classList.add('opening'); scrollTo({ top: 0, behavior: 'instant' }); const draw = await ready.catch(() => null);
  await pause(120); await gather(draw); who.classList.add('born'); await pause(350);
  who.classList.add('set'); stage.classList.add('dressed', 'fresh'); if (!calm) shower(22);
  await pause(2800); stage.classList.remove('fresh'); root.classList.add('opened'); more.classList.add('on'); rest.forEach((e) => { e.inert = false; }); look();
});

// flowers for Dhurya, from any place on the page
$('bless').onclick = () => { if (petals.length < 300) shower(90); };

// countdown, to 11 in the morning in India
const day = new Date('2027-02-12T11:00:00+05:30'), end = new Date('2027-02-12T14:00:00+05:30'), cells = [...document.querySelectorAll('#count b')];
const tick = () => {
  const s = Math.floor((day - Date.now()) / 1000);
  if (s <= 0) { $('count').className = 'count done in'; $('count').textContent = Date.now() < end ? 'आज सोहळा आहे, नक्की या!' : 'आपल्या आशीर्वादांबद्दल मनःपूर्वक आभार'; return; }
  [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach((n, i) => { cells[i].textContent = marathi(n); });
  setTimeout(tick, 1000);
};
tick();

const seen = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); e.target.querySelectorAll('.walk').forEach((v) => v.classList.add('in')); seen.unobserve(e.target); } }), { threshold: 0.15 });
const look = () => document.querySelectorAll('.reveal, .lines > *, .meadow').forEach((e) => seen.observe(e));
