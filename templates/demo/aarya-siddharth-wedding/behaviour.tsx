// @ts-nocheck
"use client";
import { useEffect } from "react";
import { WEDDING_CONFIG } from "./config";

const CDN_SCRIPTS = [
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js",
  "https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js",
  "https://unpkg.com/lenis@1.1.18/dist/lenis.min.js",
];

function loadScript(src: string) {
  return new Promise<void>((resolve) => {
    if (document.querySelector(`script[data-aarya="${src}"]`)) return resolve();
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.dataset.aarya = src;
    script.onload = () => resolve();
    script.onerror = () => resolve();
    document.head.appendChild(script);
  });
}

export function AaryaBehaviour() {
  useEffect(() => {
    let cancelled = false;
    const boot = async () => {
      for (const src of CDN_SCRIPTS) await loadScript(src);
      if (cancelled) return;
      const cfg = WEDDING_CONFIG;
        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      
        // 1. Bind config.js values into [data-bind] elements
        function resolvePath(obj, path) {
          return path.split('.').reduce((acc, key) => (acc ? acc[key] : ''), obj);
        }
      
        document.querySelectorAll('[data-bind]').forEach((el) => {
          const val = resolvePath(cfg, el.getAttribute('data-bind'));
          if (typeof val === 'string') el.textContent = val;
        });
      
        // Venue links
        const mapIframe = document.getElementById('venue-map-iframe');
        if (mapIframe) mapIframe.src = cfg.venue.mapsEmbedUrl;
        const dirBtn = document.getElementById('venue-directions-btn');
        if (dirBtn) dirBtn.href = cfg.venue.mapsLink;
      
        // 2. Render Story Steps
        const storyContainer = document.getElementById('story-copy-container');
        if (storyContainer) {
          cfg.story.forEach((step, idx) => {
            const div = document.createElement('div');
            div.className = 'story-step' + (idx === 0 ? ' is-active' : '');
            div.setAttribute('data-story-step', String(idx));
            div.innerHTML = `
              <p class="story-step-mr">${step.marathiTitle}</p>
              <h2 class="story-step-en">${step.englishTitle}</h2>
              <p class="story-step-caption">${step.caption}</p>
            `;
            storyContainer.appendChild(div);
          });
        }
      
        // 3. Render Events + .ics Calendar Download
        function downloadIcs(ev) {
          const ics = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//Aaiyeji//Puneri Wedding Invitation//EN',
            'BEGIN:VEVENT',
            `UID:${ev.id}-${Date.now()}@aaiyeji.in`,
            'DTSTAMP:20260101T000000Z',
            `DTSTART;TZID=Asia/Kolkata:${ev.isoStart}`,
            `DTEND;TZID=Asia/Kolkata:${ev.isoEnd}`,
            `SUMMARY:${cfg.couple.namesCombined} — ${ev.name}`,
            `DESCRIPTION:${ev.description}`,
            `LOCATION:${ev.venue}`,
            'END:VEVENT',
            'END:VCALENDAR',
          ].join('\r\n');
      
          const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${ev.id}-invitation.ics`;
          document.body.appendChild(a);
          a.click();
          document.body.removeChild(a);
          URL.revokeObjectURL(url);
        }
      
        const eventsGrid = document.getElementById('events-grid');
        if (eventsGrid) {
          cfg.events.forEach((ev) => {
            const card = document.createElement('article');
            card.className = 'event-card';
            card.innerHTML = `
              <img src="${ev.bgImage}" alt="${ev.name}" class="event-card-bg" loading="lazy" />
              <div class="event-card-scrim"></div>
              <div class="event-card-body">
                <p class="event-mr">${ev.marathiName}</p>
                <h3 class="event-name">${ev.name}</h3>
                <p class="event-meta">${ev.date} · ${ev.time}<br/>${ev.venue}</p>
                <p class="event-desc">${ev.description}</p>
                <div class="event-actions">
                  <button type="button" class="event-btn" data-cal="${ev.id}">Add to Calendar</button>
                  <a href="${cfg.venue.mapsLink}" target="_blank" rel="noopener noreferrer" class="event-btn">Directions</a>
                </div>
              </div>
            `;
            const calBtn = card.querySelector('[data-cal]');
            if (calBtn) calBtn.addEventListener('click', () => downloadIcs(ev));
            eventsGrid.appendChild(card);
          });
        }
      
        // 4. Music Controller (song.mp3 + Web Audio fallback, 2s fade-in, sessionStorage, visibility)
        const musicBtn = document.getElementById('music-toggle');
        const iconOn = document.getElementById('icon-sound-on');
        const iconOff = document.getElementById('icon-sound-off');
        const audio = new Audio();
        if (cfg.audio.src) audio.src = cfg.audio.src;
        audio.loop = true;
        audio.volume = 0;
      
        let isMuted = sessionStorage.getItem('aaiyeji_muted') === 'true';
        let hasStarted = false;
        let useFallbackSynth = false;
        let audioCtx = null;
        let synthGain = null;
        if (!cfg.audio.src) useFallbackSynth = true;
      
        audio.addEventListener('error', () => {
          useFallbackSynth = true;
        });
      
        function updateMusicUI(playing) {
          if (!musicBtn) return;
          musicBtn.classList.toggle('is-playing', playing);
          musicBtn.setAttribute('aria-pressed', String(playing));
          if (iconOn) iconOn.hidden = !playing;
          if (iconOff) iconOff.hidden = playing;
        }
      
        function startFallbackSynth() {
          const Ctx = window.AudioContext || window.webkitAudioContext;
          if (!Ctx) return;
          if (!audioCtx) {
            audioCtx = new Ctx();
            synthGain = audioCtx.createGain();
            synthGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
            synthGain.gain.exponentialRampToValueAtTime(0.06, audioCtx.currentTime + 2.0);
            synthGain.connect(audioCtx.destination);
            [146.83, 220.0, 293.66].forEach((freq, i) => {
              const osc = audioCtx.createOscillator();
              const g = audioCtx.createGain();
              osc.type = i === 1 ? 'triangle' : 'sine';
              osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
              g.gain.setValueAtTime(i === 0 ? 0.45 : 0.22, audioCtx.currentTime);
              osc.connect(g);
              g.connect(synthGain);
              osc.start();
            });
          } else {
            audioCtx.resume();
            synthGain.gain.setTargetAtTime(0.06, audioCtx.currentTime, 0.4);
          }
          updateMusicUI(true);
        }
      
        function fadeInAudio() {
          if (isMuted) {
            updateMusicUI(false);
            return;
          }
          if (useFallbackSynth) {
            startFallbackSynth();
            return;
          }
          audio.volume = 0;
          audio
            .play()
            .then(() => {
              updateMusicUI(true);
              if (window.gsap) {
                window.gsap.to(audio, { volume: cfg.audio.volume, duration: 2 });
              } else {
                audio.volume = cfg.audio.volume;
              }
            })
            .catch(() => {
              useFallbackSynth = true;
              startFallbackSynth();
            });
        }
      
        function pauseMusic() {
          audio.pause();
          if (audioCtx && synthGain) {
            synthGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.25);
          }
          updateMusicUI(false);
        }
      
        if (musicBtn) {
          musicBtn.addEventListener('click', () => {
            isMuted = !isMuted;
            sessionStorage.setItem('aaiyeji_muted', String(isMuted));
            if (isMuted) {
              pauseMusic();
            } else {
              hasStarted = true;
              fadeInAudio();
            }
          });
        }
      
        document.addEventListener('visibilitychange', () => {
          if (!hasStarted) return;
          if (document.hidden) {
            pauseMusic();
          } else if (!isMuted) {
            fadeInAudio();
          }
        });
      
        // 5. Splash Door Opening + Lenis + GSAP Animations
        const splash = document.getElementById('splash');
        const openBtn = document.getElementById('open-invite-btn');
        const mainContent = document.getElementById('main-content');
      
        function initAnimations() {
          if (typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;
          const { gsap, ScrollTrigger } = window;
          gsap.registerPlugin(ScrollTrigger);
      
          // Lenis smooth scroll
          if (typeof window.Lenis !== 'undefined' && !prefersReduced) {
            const lenis = new window.Lenis({ duration: 1.15, smoothWheel: true });
            lenis.on('scroll', ScrollTrigger.update);
            gsap.ticker.add((time) => lenis.raf(time * 1000));
            gsap.ticker.lagSmoothing(0);
          }
      
          if (prefersReduced) {
            const ribbon = document.getElementById('scroll-ribbon');
            if (ribbon) ribbon.style.display = 'none';
            gsap.from('#royal-scroll', { opacity: 0, duration: 0.8, ease: 'power2.out' });
            return;
          }
      
          // 2. Scroll Unroll (One cohesive GSAP timeline + ScrollTrigger, pinned, scrub: true)
          const scrollSection = document.getElementById('scroll-reveal');
          const scrollSheet = document.getElementById('scroll-sheet');
          const sheetContent = document.getElementById('scroll-sheet-content');
          const scrollRibbon = document.getElementById('scroll-ribbon');
          const rodBottom = document.getElementById('rod-bottom');
          const sheetShimmer = document.getElementById('sheet-shimmer');
      
          function measureSheetHeight() {
            if (!sheetContent) return 420;
            const maxAvailable = Math.max(280, window.innerHeight - 130);
            return Math.min(sheetContent.scrollHeight, maxAvailable);
          }
      
          let scrollTl = null;
          function buildScrollTimeline() {
            if (!scrollSection || !scrollSheet) return;
            if (scrollTl) {
              scrollTl.scrollTrigger && scrollTl.scrollTrigger.kill();
              scrollTl.kill();
            }
      
            const fullH = measureSheetHeight();
            if (sheetContent) sheetContent.style.minHeight = `${fullH}px`;
            gsap.set(scrollSheet, { height: 0 });
            if (scrollRibbon) gsap.set(scrollRibbon, { x: 0, opacity: 1 });
            if (rodBottom) gsap.set(rodBottom, { y: 0 });
            if (sheetShimmer) gsap.set(sheetShimmer, { xPercent: 0 });
      
            scrollTl = gsap.timeline({
              scrollTrigger: {
                trigger: scrollSection,
                start: 'top top',
                end: () => `+=${Math.round(window.innerHeight * 1.4)}`,
                scrub: true,
                pin: true,
                invalidateOnRefresh: true,
              },
            });
      
            // 0% -> 10%: Ribbon slides off & fades
            if (scrollRibbon) {
              scrollTl.to(scrollRibbon, { x: 56, opacity: 0, duration: 10, ease: 'power1.in' }, 0);
            }
      
            // 10% -> 90%: Sheet opens downward; bottom rod travels automatically as flex sibling
            scrollTl.to(scrollSheet, { height: fullH, duration: 80, ease: 'none' }, 10);
      
            // 90% -> 100%: Subtle settle on bottom rod + gold shimmer sweep
            if (rodBottom) {
              scrollTl.to(rodBottom, { y: 6, duration: 4, ease: 'power1.out' }, 90);
              scrollTl.to(rodBottom, { y: 0, duration: 6, ease: 'power2.inOut' }, 94);
            }
            if (sheetShimmer) {
              scrollTl.to(sheetShimmer, { x: '240%', duration: 10, ease: 'power1.inOut' }, 90);
            }
          }
      
          if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(() => {
              buildScrollTimeline();
              ScrollTrigger.refresh();
            });
          } else {
            buildScrollTimeline();
          }
      
          let resizeTimer;
          window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(() => {
              buildScrollTimeline();
              ScrollTrigger.refresh();
            }, 200);
          });
      
          // 3. Hero slow zoom + garland sway + falling petals
          gsap.fromTo(
            '.hero-couple-img',
            { scale: 1 },
            {
              scale: 1.1,
              ease: 'none',
              scrollTrigger: {
                trigger: '#hero',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
      
          gsap.to('.hero-garland', {
            rotation: 2.5,
            duration: 3.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
      
          const petalsLayer = document.getElementById('petals-layer');
          if (petalsLayer) {
            const count = window.innerWidth < 768 ? 12 : 25;
            for (let i = 0; i < count; i++) {
              const p = document.createElement('span');
              p.className = 'petal';
              p.style.left = `${Math.random() * 100}%`;
              p.style.backgroundPosition = `${(i * 47) % 100}% ${(i * 29) % 100}%`;
              const size = 14 + Math.random() * 14;
              p.style.width = `${size}px`;
              p.style.height = `${size * 1.2}px`;
              petalsLayer.appendChild(p);
      
              gsap.to(p, {
                y: '115vh',
                x: (Math.random() - 0.5) * 140,
                rotation: 180 + Math.random() * 240,
                duration: 7 + Math.random() * 6,
                delay: Math.random() * 6,
                repeat: -1,
                ease: 'none',
              });
            }
          }
      
          // 4. Our Story Sticky Crossfade
          const storyImgs = document.querySelectorAll('[data-story-img]');
          const storySteps = document.querySelectorAll('[data-story-step]');
          let currentStep = 0;
      
          ScrollTrigger.create({
            trigger: '#our-story',
            start: 'top top',
            end: '+=1500',
            pin: true,
            scrub: true,
            onUpdate: (self) => {
              const nextStep = Math.min(2, Math.floor(self.progress * 3));
              if (nextStep !== currentStep) {
                currentStep = nextStep;
                storyImgs.forEach((img, idx) => img.classList.toggle('is-active', idx === nextStep));
                storySteps.forEach((st, idx) => st.classList.toggle('is-active', idx === nextStep));
              }
            },
          });
      
          // 5. Events slide & fade in
          gsap.from('.event-card', {
            y: 36,
            opacity: 0,
            duration: 0.75,
            stagger: 0.15,
            scrollTrigger: {
              trigger: '#events',
              start: 'top 78%',
            },
          });
      
          // 6. Gallery desktop-only slow parallax
          if (window.innerWidth >= 768) {
            gsap.to('.gallery-card', {
              y: (i) => (i % 2 === 0 ? -18 : 18),
              ease: 'none',
              scrollTrigger: {
                trigger: '#gallery',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            });
          }
        }
      
        if (openBtn && splash && mainContent) {
          openBtn.addEventListener('click', () => {
            hasStarted = true;
            fadeInAudio();
            mainContent.classList.add('is-revealed');
      
            if (prefersReduced || typeof window.gsap === 'undefined') {
              splash.style.display = 'none';
              initAnimations();
              return;
            }
      
            const tl = window.gsap.timeline({
              onComplete: () => {
                splash.style.display = 'none';
                initAnimations();
              },
            });
      
            tl.to('.splash-content, .splash-garland, .splash-overlay', {
              opacity: 0,
              duration: 0.45,
              ease: 'power2.out',
            })
              .to('.door-half--left', { xPercent: -100, duration: 1.0, ease: 'power3.inOut' }, 0.15)
              .to('.door-half--right', { xPercent: 100, duration: 1.0, ease: 'power3.inOut' }, 0.15);
          });
        }
      
        // 6. WhatsApp RSVP Form
        const rsvpForm = document.getElementById('rsvp-form');
        const rsvpThanks = document.getElementById('rsvp-thanks');
        const rsvpError = document.getElementById('rsvp-error');
        const rsvpReset = document.getElementById('rsvp-reset-btn');
      
        if (rsvpForm && rsvpThanks) {
          rsvpForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('rsvp-name').value.trim();
            const guests = document.getElementById('rsvp-guests').value.trim();
            const attendingEl = rsvpForm.querySelector('input[name="attending"]:checked');
            const attending = attendingEl ? attendingEl.value : 'Yes';
            const msg = document.getElementById('rsvp-message').value.trim();
      
            if (!name) {
              if (rsvpError) rsvpError.textContent = 'Please enter your name.';
              return;
            }
            if (rsvpError) rsvpError.textContent = '';
      
            const text = encodeURIComponent(
              `नमस्कार! RSVP for ${cfg.couple.namesCombined} (${cfg.couple.weddingDateDisplay}):\n` +
                `Name: ${name}\n` +
                `Attending: ${attending}\n` +
                `Guests: ${guests}\n` +
                (msg ? `Message: ${msg}` : '')
            );
      
            window.open(`https://wa.me/${cfg.rsvp.whatsappNumber}?text=${text}`, '_blank', 'noopener');
            rsvpForm.hidden = true;
            rsvpThanks.hidden = false;
          });
      
          if (rsvpReset) {
            rsvpReset.addEventListener('click', () => {
              rsvpForm.reset();
              rsvpForm.hidden = false;
              rsvpThanks.hidden = true;
            });
          }
        }
    };
    void boot();
    return () => {
      cancelled = true;
    };
  }, []);
  return null;
}
