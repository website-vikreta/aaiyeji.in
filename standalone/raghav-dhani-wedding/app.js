(() => {
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => [...document.querySelectorAll(s)];
  const t = window.C.en;
  const body = document.body;
  const intro = $('#intro');
  const audio = $('#audio');
  const musicBtn = $('#music');

  // Populate static keyed copy & placeholders
  $$('[data-k]').forEach((el) => (el.textContent = t[el.dataset.k] ?? ''));
  $$('[data-ph]').forEach((el) => (el.placeholder = t[el.dataset.ph] ?? ''));
  $('#gtkMapLink').href = t.gtkMap;
  const hashEl = $('#hashCode'), hashSec = $('#hashtag');
  new IntersectionObserver((es, o) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    o.disconnect();
    let i = 0;
    const iv = setInterval(() => {
      hashEl.textContent = window.C.hashtag.slice(0, ++i);
      if (i >= window.C.hashtag.length) { clearInterval(iv); hashEl.classList.add('done'); hashSec.classList.add('typed'); }
    }, 70);
  }), { threshold: 0.6 }).observe(hashSec);

  // Hide scroll cue on scroll
  const hideCue = () => {
    if (scrollY > 10) {
      body.classList.add('scrolled');
      removeEventListener('scroll', hideCue);
    }
  };
  addEventListener('scroll', hideCue, { passive: true });

  // Scroll reveal
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))),
    { threshold: 0.16 }
  );
  const watch = (els) => els.forEach((el) => io.observe(el));

  // Intro Scroll-to-Unroll
  let opened = false;
  function syncMusic() {
    const playing = !audio.paused;
    musicBtn.classList.toggle('off', !playing);
    musicBtn.setAttribute('aria-label', playing ? 'Pause wedding music' : 'Play wedding music');
    musicBtn.setAttribute('aria-pressed', String(playing));
  }
  function unroll() {
    if (opened) return;
    opened = true;
    intro.classList.add('opening');
    body.classList.add('unrolled');
    audio.currentTime = 0;
    audio.play().catch(() => {});
    setTimeout(() => {
      intro.classList.add('done');
      body.classList.remove('locked');
      musicBtn.hidden = false;
      syncMusic();
    }, 2500);
  }
  intro.addEventListener('click', unroll);
  intro.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); unroll(); } });
  musicBtn.onclick = () => (audio.paused ? audio.play().catch(() => {}) : audio.pause());
  audio.addEventListener('play', syncMusic);
  audio.addEventListener('pause', syncMusic);

  // Hero petals
  $('#petals').innerHTML = Array.from({ length: 6 }, () =>
    `<i style="left:${Math.random() * 100}%;--dx:${Math.random() * 110 - 55}px;animation-duration:${10 + Math.random() * 7}s;animation-delay:${-Math.random() * 12}s;transform:scale(${0.6 + Math.random() * 0.55})"></i>`
  ).join('');

  // Elders list
  $('#eldersList').innerHTML = t.elders
    .map((e) => `<div class="elder-item"><strong>${e.names}</strong><span>${e.role}</span></div>`)
    .join('');

  // Countdown
  const cdNums = $$('#cd b');
  $$('[data-kd]').forEach((el) => (el.textContent = t.cdLabels[+el.dataset.kd] || ''));
  const target = new Date(window.C.shaadi).getTime();
  function tick() {
    const s = Math.max(0, Math.floor((target - Date.now()) / 1000));
    [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
      .forEach((n, i) => (cdNums[i].textContent = String(n).padStart(2, '0')));
  }
  tick();
  setInterval(tick, 1000);

  // Pinned doors: open / glow / story card are scrubbed by scroll, eased with a lerp for the "buttery" feel
  const doorSec = $('#story'), doorStage = $('#doorStage');
  const ease = (x) => (x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x));
  const seg = (p, a, b) => ease((p - a) / (b - a));
  let dTarget = 0, dCur = 0;
  const calcDoor = () => {
    const r = doorSec.getBoundingClientRect();
    dTarget = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  };
  // ---- Motion engine: one rAF loop, time-based easing (same feel at 60/120Hz), reads before writes ----
  const k = (dt, tau) => 1 - Math.exp(-dt / tau);
  const layers = $$('.hl, .gl').map((el) => ({ el, f: +el.dataset.f, px: +(el.dataset.px || 0), box: el.closest('.hero, .layer-stack'), cy: 0, cx: 0 }));
  const boxes = [...new Set(layers.map((l) => l.box))];
  let ptx = 0, lastT = performance.now(), lastOpen = '', lastCard = '';
  const layerY = (l, r) => (r.top + r.height / 2 - innerHeight / 2) * l.f;
  { const rs = new Map(boxes.map((b) => [b, b.getBoundingClientRect()])); layers.forEach((l) => (l.cy = layerY(l, rs.get(l.box)))); }
  const frame = (t) => {
    const dt = Math.min(64, t - lastT); lastT = t;
    // reads
    const rs = new Map(boxes.map((b) => [b, b.getBoundingClientRect()]));
    // doors
    dCur += (dTarget - dCur) * k(dt, 130);
    if (Math.abs(dTarget - dCur) < 0.0004) dCur = dTarget;
    const o = seg(dCur, 0.06, 0.42).toFixed(4), c = seg(dCur, 0.38, 0.74).toFixed(4);
    if (o !== lastOpen) { doorStage.style.setProperty('--open', o); lastOpen = o; }
    if (c !== lastCard) { doorStage.style.setProperty('--card', c); lastCard = c; }
    // parallax layers (only those near the viewport, only when they actually move)
    const ky = k(dt, 170), kx = k(dt, 260);
    for (const l of layers) {
      const r = rs.get(l.box);
      // off-screen: park the layer at its target so it never slides into place when it scrolls in
      if (r.bottom < -200 || r.top > innerHeight + 200) { l.cy = layerY(l, r); continue; }
      const ny = l.cy + (layerY(l, r) - l.cy) * ky, nx = l.cx + (ptx * l.px - l.cx) * kx;
      if (Math.abs(ny - l.cy) < 0.01 && Math.abs(nx - l.cx) < 0.01) continue;
      l.cy = ny; l.cx = nx;
      l.el.style.translate = `${nx.toFixed(2)}px ${ny.toFixed(2)}px`;
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  addEventListener('scroll', calcDoor, { passive: true });
  // Tap the doors (or the arrow) to open them: glide the page through the pinned section so scroll and doors stay in sync
  const doorCue = $('#doorCue');
  let glide = 0;
  const openDoors = () => {
    const r = doorSec.getBoundingClientRect();
    const from = scrollY, to = scrollY + r.top + (r.height - innerHeight) * 0.8;
    if (to <= from + 4) return;
    const t0 = performance.now(), dur = 2200;
    cancelAnimationFrame(glide);
    const stepG = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      scrollTo({ top: from + (to - from) * e, behavior: 'instant' });
      if (k < 1) glide = requestAnimationFrame(stepG);
    };
    glide = requestAnimationFrame(stepG);
  };
  const stopGlide = () => cancelAnimationFrame(glide);
  ['wheel', 'touchstart', 'keydown'].forEach((ev) => addEventListener(ev, stopGlide, { passive: true }));
  doorStage.addEventListener('click', () => { if (dCur < 0.5) openDoors(); });
  doorCue.addEventListener('click', openDoors);
  addEventListener('scroll', () => {
    const closed = dTarget < 0.04;
    doorCue.classList.toggle('gone', !closed);
    doorStage.classList.toggle('closed', closed);
  }, { passive: true });
  doorStage.classList.add('closed');
  addEventListener('resize', calcDoor);
  calcDoor();
  addEventListener('pointermove', (e) => { ptx = e.clientX / innerWidth - 0.5; }, { passive: true });
  addEventListener('deviceorientation', (e) => { if (e.gamma != null) ptx = Math.max(-.5, Math.min(.5, e.gamma / 60)); });

  // ---- Smooth scrolling for wheel, trackpad and keyboard on desktop (touch keeps native momentum) ----
  if (matchMedia('(pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let sTarget = scrollY, sCur = scrollY, raf = 0, sLast = 0;
    const maxY = () => document.documentElement.scrollHeight - innerHeight;
    const step = (t) => {
      const dt = Math.min(64, t - sLast); sLast = t;
      sCur += (sTarget - sCur) * k(dt, 140);
      if (Math.abs(sTarget - sCur) < 0.5) { sCur = sTarget; raf = 0; } else raf = requestAnimationFrame(step);
      scrollTo({ top: sCur, behavior: 'instant' });
    };
    const go = (to) => {
      if (!raf) { sCur = scrollY; sTarget = scrollY; sLast = performance.now(); raf = requestAnimationFrame(step); }
      sTarget = Math.max(0, Math.min(maxY(), to(sTarget)));
    };
    const stop = () => { if (raf) { cancelAnimationFrame(raf); raf = 0; } };
    addEventListener('wheel', (e) => {
      if (e.ctrlKey || document.body.classList.contains('locked')) return;
      e.preventDefault();
      const d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
      go((y) => y + d);
    }, { passive: false });
    addEventListener('keydown', (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest('input, textarea, select, [contenteditable]')) return;
      const page = innerHeight * 0.85;
      const map = { ArrowDown: (y) => y + 110, ArrowUp: (y) => y - 110, PageDown: (y) => y + page, PageUp: (y) => y - page,
        ' ': (y) => y + (e.shiftKey ? -page : page), Home: () => 0, End: () => maxY() };
      if (!map[e.key]) return;
      e.preventDefault(); go(map[e.key]);
    });
    // any direct input (scrollbar drag, touch, clicking a link) takes over immediately
    addEventListener('pointerdown', stop, { passive: true });
    addEventListener('touchstart', stop, { passive: true });
  }

  // Celebrations (4 arched illustrations + crowned kumkum cards)
  const crownSvg = `<svg viewBox="0 0 400 72" aria-hidden="true"><path d="M12 68 L175 68 Q200 10 200 6 Q200 10 225 68 L388 68" fill="#73181d" stroke="#e3bc6b" stroke-width="2.5"/><path d="M150 62 Q200 22 250 62" fill="none" stroke="#c9963b" stroke-width="2"/><circle cx="200" cy="24" r="6" fill="#e3bc6b"/><circle cx="170" cy="46" r="3" fill="#e3bc6b"/><circle cx="230" cy="46" r="3" fill="#e3bc6b"/></svg>`;
  // intrinsic sizes so lazy images reserve their space (no layout jump while scrolling)
  const EV_DIMS = { 'img/fn-nalangu.webp': [921, 1076], 'img/fn-sangeet.webp': [928, 1152], 'img/fn-muhurtham.webp': [928, 1152], 'img/fn-reception.webp': [928, 1152] };
  const evDims = (src) => (EV_DIMS[src] ? `width="${EV_DIMS[src][0]}" height="${EV_DIMS[src][1]}"` : '');
  $('#eventsList').innerHTML = t.events.map((ev) => `
    <article class="ev-wrap rv">
      <div class="ev-scene empty" data-title="${ev.title}">
        <img decoding="async" loading="lazy" ${evDims(ev.img)} src="${ev.img}" alt="${ev.title}" onload="this.parentNode.classList.remove('empty')" onerror="this.remove()">
      </div>
      <div class="ev-card">
        <div class="ev-crown" aria-hidden="true">
          <img decoding="async" loading="lazy" width="760" height="144" src="img/event-crown.webp" alt="" onload="this.parentNode.classList.add('has-art')" onerror="this.remove()">
          ${crownSvg}
        </div>
        <p class="ev-date">${ev.date}</p>
        <h3 class="ev-title">${ev.title}</h3>
        <dl class="ev-meta">
          <div><dt>Time</dt><dd>${ev.time}</dd></div>
          <div><dt>Venue</dt><dd>${ev.venue} · ${ev.addr}</dd></div>
          <div><dt>Attire</dt><dd>${ev.attire}</dd></div>
        </dl>
        <p class="ev-desc">${ev.desc}</p>
        ${ev.timeline ? `<div class="ev-tl">${ev.timeline.map(([tm, lb]) => `<div><span>${tm}</span><strong>${lb}</strong></div>`).join('')}</div>` : ''}
        ${ev.map ? `<a class="ev-map" href="${ev.map}" target="_blank" rel="noopener">View Location →</a>` : ''}
      </div>
    </article>
  `).join('');

  // Gallery carousel
  const P = t.photos;
  const scat = [['left:5%;top:34px', -10], ['right:5%;top:22px', 8], ['left:2%;top:238px', 7], ['right:3%;top:262px', -9]];
  $('#miniThumbs').innerHTML = P.slice(0, 4)
    .map((p, i) => `<i style="${scat[i][0]};--r:${scat[i][1]}deg;animation-delay:${-i * 1.7}s"><img decoding="async" loading="lazy" width="720" height="960" src="${p.src}" alt="" onerror="this.remove()"></i>`)
    .join('');
  $('#slides').innerHTML = P.map((p) => `<div class="g-slide"><img decoding="async" loading="lazy" width="720" height="960" src="${p.src}" alt="${p.cap}" onerror="this.remove()"></div>`).join('');
  const slides = $$('.g-slide');
  let cur = 0;
  function showSlide(n) {
    cur = (n + P.length) % P.length;
    const prev = (cur - 1 + P.length) % P.length;
    const next = (cur + 1) % P.length;
    slides.forEach((el, i) => {
      el.className = 'g-slide' + (i === cur ? ' cur' : i === prev ? ' prev' : i === next ? ' next' : '');
    });
    $('#galCap').textContent = P[cur].cap;
    $('#galCount').textContent = `${cur + 1} / ${P.length}`;
  }
  $('#galPrev').onclick = () => showSlide(cur - 1);
  $('#galNext').onclick = () => showSlide(cur + 1);
  let x0 = null;
  $('#carousel').addEventListener('pointerdown', (e) => (x0 = e.clientX));
  $('#carousel').addEventListener('pointerup', (e) => {
    if (x0 !== null && Math.abs(e.clientX - x0) > 36) showSlide(cur + (e.clientX < x0 ? 1 : -1));
    x0 = null;
  });
  showSlide(0);

  // RSVP
  $('#attGrid').innerHTML = t.fOpts
    .map((o, i) => `<label><input type="radio" name="a" value="${o.val}" ${i === 0 ? 'checked' : ''}><span><b>${o.icon}</b>${o.label}</span></label>`)
    .join('');
  $$('.stepper button').forEach((b) => (b.onclick = () => {
    const inp = b.parentNode.querySelector('input');
    inp.value = Math.min(20, Math.max(1, +inp.value + +b.dataset.step));
  }));
  $('#rsvpForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const chosen = t.fOpts.find((o) => o.val === f.get('a'))?.label || f.get('a');
    const msg = `${t.groom} & ${t.bride} · Wedding RSVP\nName: ${f.get('n')}\nPhone: ${f.get('p') || '-'}\nEmail: ${f.get('e') || '-'}\nSong: ${f.get('s') || '-'}\nResponse: ${chosen}\nGuests: ${f.get('g')}\n${f.get('m') || ''}`;
    window.open(`https://wa.me/${window.C.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank');
  });

  // Hashtag
  const flashBtn = (el, temp, orig) => {
    el.textContent = temp;
    setTimeout(() => (el.textContent = orig), 1800);
  };
  $('#copyHashBtn').onclick = () => {
    navigator.clipboard?.writeText(window.C.hashtag).catch(() => {});
    flashBtn($('#copyHashTxt'), t.hashCopied, t.hashCopy);
  };


  watch($$('.rv'));
})();
