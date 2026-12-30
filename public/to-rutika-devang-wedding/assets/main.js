/**
 * Konkan Wedding Invitation — Main Interactivity
 * Wires all optimized painted WebP images, 3D teakwood door gate,
 * parallax sky, scroll reveals, live countdown, .ics calendar download,
 * optional music player, and RSVP (saved to Google Sheet).
 */
import { SITE_CONFIG } from "./site.config.js";

const doc = document.documentElement;
const isEnglish = doc.lang === "en";
const basePrefix = document.body.dataset.base || "./";

doc.classList.add("js");

if ("scrollRestoration" in history) history.scrollRestoration = "manual";
scrollTo(0, 0);

const resolveAsset = (path) => {
  if (!path) return "";
  if (/^(https?:|data:|\/)/.test(path)) return path;
  return `${basePrefix}${path}`;
};

const imgs = SITE_CONFIG.images || {};
const isDesktop = () => matchMedia("(min-width: 1000px)").matches;

// ---- Populate all [data-img] tags cleanly from SITE_CONFIG ----
document.querySelectorAll("[data-img]").forEach((el) => {
  const key = el.dataset.img;
  if (!key || !imgs[key]) return;
  el.src = resolveAsset(imgs[key]);
  el.hidden = false;
  // When a real painted swastik seal cutout is provided, hide the temporary SVG fallback
  if (key === "swastikSeal") {
    const fallback = el.parentElement?.querySelector(".seal-fallback");
    if (fallback) fallback.hidden = true;
  }
});

// ---- Preload critical opening doors & hero layers so first reveal is seamless ----
const criticalKeys = isDesktop()
  ? ["doorWideLeft", "doorWideRight", "swastikSeal", "heroWide"]
  : ["doorLeft", "doorRight", "swastikSeal", "heroBg", "heroFrame", "heroCouple"];

const preloadTasks = criticalKeys
  .map((k) => imgs[k])
  .filter(Boolean)
  .map((src) => {
    const i = new Image();
    i.src = resolveAsset(src);
    return i.decode().catch(() => {});
  });

// ---- Optional background music ----
const audio = document.querySelector("audio");
const mute = document.querySelector(".mute");
let fadeTimer = 0;

const fadeTo = (target, ms = 1400) => {
  if (!audio) return;
  clearInterval(fadeTimer);
  const start = audio.volume;
  const t0 = performance.now();
  fadeTimer = setInterval(() => {
    const k = Math.min(1, (performance.now() - t0) / ms);
    audio.volume = start + (target - start) * k;
    if (k >= 1) {
      clearInterval(fadeTimer);
      if (!target) audio.pause();
    }
  }, 45);
};

const playMusic = () => {
  if (!audio || !audio.getAttribute("src")) return;
  audio.volume = 0;
  audio.play().then(() => fadeTo(SITE_CONFIG.maxVolume ?? 0.5)).catch(() => {});
};

if (audio && mute && SITE_CONFIG.musicSrc) {
  audio.src = resolveAsset(SITE_CONFIG.musicSrc);
  audio.addEventListener("loadedmetadata", () => (mute.hidden = false), { once: true });
  audio.addEventListener("play", () => mute.classList.add("on"));
  audio.addEventListener("pause", () => mute.classList.remove("on"));
  mute.addEventListener("click", () => (audio.paused ? playMusic() : fadeTo(0, 600)));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && !audio.paused) audio.pause();
  });
}

// ---- Opening gate: 3D carved teakwood wada doors ----
const gate = document.querySelector(".gate");
const openBtn = gate?.querySelector(".open");

if (gate && openBtn) {
  gate.style.setProperty("--p", ".45");
  Promise.race([
    Promise.all(preloadTasks),
    new Promise((r) => setTimeout(r, 2600)),
  ]).then(() => requestAnimationFrame(() => gate.classList.add("shown")));

  Promise.race([
    document.fonts?.ready || Promise.resolve(),
    new Promise((r) => setTimeout(r, 4200)),
  ]).then(() => {
    gate.style.setProperty("--p", "1");
    gate.classList.add("ready");
    if (audio && SITE_CONFIG.musicSrc) {
      audio.preload = "auto";
      audio.load();
    }
  });

  openBtn.addEventListener("click", () => {
    if (gate.classList.contains("opening")) return;
    gate.classList.add("shown", "ready", "opening");
    document.body.classList.add("opened");
    playMusic();
    setTimeout(() => gate.classList.add("gone"), 2250);
  });
} else {
  document.body.classList.add("opened");
}

// ---- Mobile hero sky parallax ----
const skyLayer = document.querySelector(".hero-bg");
const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (skyLayer && !prefersReduced) {
  let ticking = false;
  addEventListener(
    "scroll",
    () => {
      if (isDesktop() || ticking || scrollY > innerHeight * 1.3) return;
      ticking = true;
      requestAnimationFrame(() => {
        skyLayer.style.translate = `0 ${scrollY * 0.28}px`;
        ticking = false;
      });
    },
    { passive: true }
  );
}

// ---- Wide-screen coastal twilight -> night side darkening ----
const root = document.documentElement;
let nightBusy = false;
addEventListener(
  "scroll",
  () => {
    if (nightBusy) return;
    nightBusy = true;
    requestAnimationFrame(() => {
      const maxScroll = Math.max(1, root.scrollHeight - innerHeight);
      const p = scrollY / maxScroll;
      root.style.setProperty("--night", Math.min(1, Math.max(0, (p - 0.52) / 0.42)).toFixed(3));
      nightBusy = false;
    });
  },
  { passive: true }
);

// ---- Scroll reveal ----
const io = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("in-view");
      io.unobserve(e.target);
    }
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".r").forEach((el, i) => {
  el.style.transitionDelay = `${(i % 3) * 75}ms`;
  io.observe(el);
});

// ---- Live Countdown ----
const targetTime = new Date(SITE_CONFIG.weddingDateISO).getTime();
const ddEl = document.querySelector("[data-cd='d']");
const hhEl = document.querySelector("[data-cd='h']");
const mmEl = document.querySelector("[data-cd='m']");
const ssEl = document.querySelector("[data-cd='s']");
const pad = (n) => String(n).padStart(2, "0");
const toMarathiDigits = (str) =>
  isEnglish ? str : str.replace(/\d/g, (d) => "०१२३४५६७८९"[Number(d)]);

const updateCountdown = () => {
  if (!ddEl || !hhEl || !mmEl || !ssEl) return;
  const diff = Math.max(0, targetTime - Date.now());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  ddEl.textContent = toMarathiDigits(pad(d));
  hhEl.textContent = toMarathiDigits(pad(h));
  mmEl.textContent = toMarathiDigits(pad(m));
  ssEl.textContent = toMarathiDigits(pad(s));
};
updateCountdown();
setInterval(updateCountdown, 1000);

// ---- Add to Calendar (.ics download) ----
const calBtn = document.querySelector("[data-calendar]");
if (calBtn) {
  calBtn.addEventListener("click", () => {
    const info = isEnglish ? SITE_CONFIG.calendar.en : SITE_CONFIG.calendar.mr;
    const fmt = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Kokan Wedding Invite//EN",
      "BEGIN:VEVENT",
      `DTSTART:${fmt(SITE_CONFIG.weddingDateISO)}`,
      `DTEND:${fmt(SITE_CONFIG.weddingEndISO)}`,
      `SUMMARY:${info.title}`,
      `LOCATION:${info.location}`,
      `DESCRIPTION:${info.description}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");
    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "wedding-invitation.ics";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(a.href);
      a.remove();
    }, 500);
  });
}

// ---- RSVP ----
const rsvpForm = document.querySelector(".rsvp-form");
if (rsvpForm) {
  let attending = true;
  let guests = 2;

  const choiceBtns = rsvpForm.querySelectorAll(".rsvp-choice");
  const guestVal = rsvpForm.querySelector("[data-guests]");
  const guestWrap = rsvpForm.querySelector(".stepper");
  const minusBtn = rsvpForm.querySelector("[data-step='-1']");
  const plusBtn = rsvpForm.querySelector("[data-step='1']");
  const nameInput = rsvpForm.querySelector("input[name='guestName']");

  const renderGuests = () => {
    if (guestVal) guestVal.textContent = toMarathiDigits(attending ? String(guests) : "0");
    if (guestWrap) guestWrap.classList.toggle("disabled", !attending);
  };
  renderGuests();

  choiceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      attending = btn.dataset.attend === "yes";
      choiceBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderGuests();
    });
  });

  minusBtn?.addEventListener("click", () => {
    if (!attending) return;
    guests = Math.max(1, guests - 1);
    renderGuests();
  });
  plusBtn?.addEventListener("click", () => {
    if (!attending) return;
    guests = Math.min(12, guests + 1);
    renderGuests();
  });

  const statusEl = document.getElementById("rsvp-status");
  const sendBtn = rsvpForm.querySelector("button[type='submit']");
  const T = isEnglish
    ? { sending: "Sending...", done: "Thank you! Your RSVP has been received.", err: "Could not send. Please try again." }
    : { sending: "पाठवत आहे...", done: "धन्यवाद! आपली उपस्थिती कळवली गेली आहे.", err: "पाठवता आले नाही. कृपया पुन्हा प्रयत्न करा." };
  const say = (msg, err) => {
    if (!statusEl) return;
    statusEl.textContent = msg;
    statusEl.classList.toggle("err", !!err);
  };

  rsvpForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (sendBtn?.classList.contains("busy")) return;
    sendBtn?.classList.add("busy");
    sendBtn?.setAttribute("aria-busy", "true");
    say(T.sending);
    try {
      const res = await fetch("/api/rsvp/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: "rutika-devang-wedding",
          name: (nameInput?.value || "").trim(),
          attending,
          guests,
          website: rsvpForm.elements.website?.value || "",
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      say(T.done);
      rsvpForm.reset();
    } catch {
      say(T.err, true);
    } finally {
      sendBtn?.classList.remove("busy");
      sendBtn?.removeAttribute("aria-busy");
    }
  });
}

// ---- Circular-Arc 5-Card Photo Carousel (Full Color, Smooth Wheel Spin) ----
document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const cards = Array.from(carousel.querySelectorAll(".arc-card"));
  const dots = Array.from(carousel.querySelectorAll("[data-arc-dot]"));
  const prevBtn = carousel.querySelector("[data-arc-prev]");
  const nextBtn = carousel.querySelector("[data-arc-next]");
  const count = cards.length;
  if (!count) return;

  let active = Math.floor(count / 2); // Start centered on couple spotlight (index 2)

  const layout = () => {
    const desk = isDesktop();
    cards.forEach((card, i) => {
      // Shortest signed circular distance in [-floor(n/2), +floor(n/2)]
      let d = ((i - active) % count + count) % count;
      if (d > count / 2) d -= count;
      const abs = Math.abs(d);

      const x = desk
        ? (abs === 2 ? Math.sign(d) * 620 : d * 340)
        : (abs === 2 ? Math.sign(d) * 430 : d * 238);
      const y = desk ? abs * abs * 38 : abs * abs * 28;
      const rot = desk ? d * 12 : d * 10;
      const scale = abs === 0 ? (desk ? 1.04 : 1) : abs === 1 ? (desk ? 0.89 : 0.85) : (desk ? 0.76 : 0.72);
      const blur = abs === 0 ? 0 : abs === 1 ? (desk ? 1.4 : 1.2) : (desk ? 2.8 : 2.4);
      const opacity = abs === 0 ? 1 : abs === 1 ? 0.92 : 0.62;
      const z = 10 - abs;

      card.style.setProperty("--arc-x", `${x}px`);
      card.style.setProperty("--arc-y", `${y}px`);
      card.style.setProperty("--arc-rot", `${rot}deg`);
      card.style.setProperty("--arc-scale", String(scale));
      card.style.setProperty("--arc-blur", `${blur}px`);
      card.style.setProperty("--arc-op", String(opacity));
      card.style.setProperty("--arc-z", String(z));
      card.classList.toggle("is-active", abs === 0);
      card.setAttribute("aria-hidden", abs === 0 ? "false" : "true");
    });

    dots.forEach((dot, i) => {
      const on = i === active;
      dot.classList.toggle("active", on);
      dot.setAttribute("aria-selected", on ? "true" : "false");
    });
  };

  const go = (idx) => {
    active = ((idx % count) + count) % count;
    layout();
  };

  prevBtn?.addEventListener("click", () => go(active - 1));
  nextBtn?.addEventListener("click", () => go(active + 1));
  dots.forEach((dot, i) => dot.addEventListener("click", () => go(i)));
  cards.forEach((card, i) => {
    card.querySelectorAll("img").forEach((img) => {
      img.draggable = false;
    });
    card.addEventListener("click", () => {
      if (justDragged) return;
      if (i !== active) {
        go(i);
      } else {
        go(active + 1);
      }
    });
  });

  // Unified pointer swipe / mouse drag support (laptop & mobile)
  let startX = 0;
  let startY = 0;
  let dragging = false;
  let justDragged = false;

  carousel.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".arc-controls")) return;
    dragging = true;
    justDragged = false;
    startX = e.clientX;
    startY = e.clientY;
  });
  addEventListener("pointerup", (e) => {
    if (!dragging) return;
    dragging = false;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      justDragged = true;
      go(dx < 0 ? active + 1 : active - 1);
      setTimeout(() => {
        justDragged = false;
      }, 80);
    }
  });
  addEventListener("pointercancel", () => {
    dragging = false;
  });

  // Keyboard support when focused
  carousel.setAttribute("tabindex", "0");
  carousel.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(active - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(active + 1);
    }
  });

  addEventListener("resize", layout, { passive: true });
  layout();
});

// ---- Opening screen subtle scroll-down cue ----
const heroScroll = document.querySelector(".hero-scroll");
const inviteSection = document.querySelector(".sec.invite");
if (heroScroll) {
  const syncHeroScroll = () => {
    heroScroll.classList.toggle("is-hidden", scrollY > 70);
  };
  addEventListener("scroll", syncHeroScroll, { passive: true });
  syncHeroScroll();
  heroScroll.addEventListener("click", () => {
    inviteSection?.scrollIntoView({ behavior: "smooth" });
  });
}
