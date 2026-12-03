"use client";

import { useEffect } from "react";

const MAX_VOL = 0.6; // peak music volume (0-1)

/** Wires the server-rendered invitation: loader gate, scroll reveal, scroll cue and music. Renders nothing. */
export function InviteBehaviour() {
  useEffect(() => {
    const ac = new AbortController();
    const on = { signal: ac.signal };
    const timers: number[] = [];
    let alive = true;
    const body = document.body;
    const gate = document.querySelector<HTMLElement>(".gate")!;
    const audio = document.querySelector("audio")!;
    const btn = document.querySelector<HTMLButtonElement>(".mute")!;

    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    scrollTo({ top: 0, behavior: "instant" });

    // music: fades in on the first tap; the button only shows once the file is found
    let fade = 0, ending = false, resume = false;
    const fadeTo = (v: number, ms = 1600) => {
      clearInterval(fade);
      const s = audio.volume, t0 = performance.now();
      fade = window.setInterval(() => {
        const k = Math.min(1, (performance.now() - t0) / ms);
        audio.volume = s + (v - s) * k;
        if (k >= 1) {
          clearInterval(fade);
          if (!v) audio.pause();
        }
      }, 50);
    };
    const playMusic = () => {
      audio.volume = 0;
      audio.play().then(() => fadeTo(MAX_VOL)).catch(() => {});
    };
    audio.addEventListener("loadedmetadata", () => (btn.hidden = false), { ...on, once: true });
    btn.addEventListener("click", () => (audio.paused ? playMusic() : fadeTo(0, 700)), on);
    // the clip is short, so each repeat breathes: fade down near the end, restart quietly, fade back up (no hard loop click)
    audio.addEventListener("timeupdate", () => {
      if (!audio.paused && audio.duration && audio.duration - audio.currentTime < 1.4 && !ending) {
        ending = true;
        fadeTo(0.15, 1200);
      }
    }, on);
    audio.addEventListener("ended", () => {
      ending = false;
      audio.currentTime = 0;
      audio.volume = 0.15;
      audio.play().then(() => fadeTo(MAX_VOL, 1400)).catch(() => {});
    }, on);
    audio.addEventListener("play", () => btn.classList.add("on"), on);
    audio.addEventListener("pause", () => btn.classList.remove("on"), on);
    // pause when the tab is hidden, resume when it comes back
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && !audio.paused) {
        resume = true;
        audio.pause();
      } else if (!document.hidden && resume) {
        resume = false;
        audio.play().catch(() => {});
      }
    }, on);

    // smooth images: each one stays hidden until fully downloaded + decoded, then fades in (.wait in the CSS).
    // Only JS hides them, so with no JS every image still shows.
    // Lazy (below the fold) only: first-screen images sit behind the gate, which already waits for them.
    for (const i of document.querySelectorAll<HTMLImageElement>('#app img[loading="lazy"]')) {
      if (i.complete) continue;
      i.classList.add("wait");
      const show = () => i.classList.remove("wait");
      i.addEventListener("load", () => i.decode().catch(() => {}).then(show), { once: true, ...on });
      i.addEventListener("error", show, { once: true, ...on });
    }

    // loader: the gate stays disabled until the first-screen images + fonts are ready (max 8s).
    // Everything below the fold is lazy and loads while the guest scrolls; music starts downloading after.
    // decode the page's own <img>s so each waits for whichever file <picture> picked (phone or full)
    const imgs = [...document.querySelectorAll<HTMLImageElement>('img[loading="eager"]')];
    let done = 0;
    const bump = () => gate.style.setProperty("--p", String(Math.min(1, ++done / (imgs.length + 1))));
    Promise.race([
      Promise.all([
        ...imgs.map((i) => i.decode().catch(() => {}).then(bump)),
        document.fonts.ready.then(bump),
      ]),
      new Promise((r) => timers.push(window.setTimeout(r, 8000))),
    ]).then(() => {
      if (!alive) return;
      gate.classList.add("ready");
      audio.preload = "auto";
      audio.load();
    });

    // opening gate: one tap opens the doors, starts the music, unlocks scrolling (see .gate.gone in invite.css)
    gate.querySelector(".open")!.addEventListener("click", () => {
      if (!gate.classList.contains("ready")) return;
      scrollTo({ top: 0, behavior: "instant" });
      gate.classList.add("opening");
      body.classList.add("opened");
      playMusic();
      timers.push(window.setTimeout(() => {
        gate.classList.add("gone");
        scrollTo({ top: 0, behavior: "instant" });
      }, 1300));
    }, on);

    // hero scroll cue: hide it once the guest starts scrolling
    const cue = () => {
      if (scrollY > 40) {
        body.classList.add("scrolled");
        removeEventListener("scroll", cue);
      }
    };
    addEventListener("scroll", cue, { ...on, passive: true });

    // scroll reveal
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in-view");
        io.unobserve(e.target);
      }),
      { threshold: 0.2 },
    );
    document.querySelectorAll<HTMLElement>(".r,.sec").forEach((el, i) => {
      el.style.transitionDelay = `${(i % 4) * 90}ms`;
      io.observe(el);
    });

    return () => {
      alive = false;
      ac.abort();
      io.disconnect();
      timers.forEach(clearTimeout);
      clearInterval(fade);
      audio.pause();
      body.classList.remove("opened", "scrolled");
    };
  }, []);

  return null;
}
