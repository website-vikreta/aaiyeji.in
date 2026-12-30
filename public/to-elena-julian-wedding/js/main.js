(() => {
  const { CONFIG: WEDDING_CONFIG, RomanticAudioEngine, PetalParticles } = window.WeddingApp;

const RSVP_STORAGE_KEY = "wedding_invite_rsvp_v1";

const audio = new RomanticAudioEngine();
const particles = new PetalParticles(document.getElementById("petal-canvas"));

let currentGalleryIndex = 0;
let lastFocusedElement = null;

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  hydrateContent();
  initEnvelopeReveal();
  initNavigation();
  initCountdown();
  initScrollReveal();
  initGalleryLightbox();
  initFaqAccordion();
  initRsvp();
  initCalendarButtons();
});

/* ==========================================================================
   HYDRATE PAGE CONTENT FROM CONFIG
   ========================================================================== */
function hydrateContent() {
  const { couple, date, hero, quote, story, events, venue, gallery, faqs } = WEDDING_CONFIG;

  // Envelope & Header
  setText("env-partner-one", couple.partnerOne);
  setText("env-partner-two", couple.partnerTwo);
  setText("env-meta", `${date.displayDate} · ${venue.name}`);
  setText("seal-initials", `${couple.initials[0]}&${couple.initials[1]}`);
  setText("nav-monogram", couple.monogram);

  // Hero
  setText("hero-eyebrow", hero.eyebrow);
  setText("hero-partner-one", couple.partnerOne);
  setText("hero-partner-two", couple.partnerTwo);
  setText("hero-subtitle", hero.subtitle);
  setText("hero-date", date.displayDate);
  setText("hero-location", hero.locationShort);
  const heroImg = document.getElementById("hero-img");
  if (heroImg && hero.heroImage) heroImg.src = hero.heroImage;

  // Prologue
  setText("crest-monogram", `${couple.initials[0]}&${couple.initials[1]}`);
  setText("prologue-quote", `“${quote.script}”`);
  setText("prologue-attribution", quote.attribution);
  setText("family-one-name", couple.partnerOneFull);
  setText("family-one-parents", couple.partnerOneParents);
  setText("family-two-name", couple.partnerTwoFull);
  setText("family-two-parents", couple.partnerTwoParents);
  setText("prologue-note", quote.welcomeNote);

  // Our Story
  const storyContainer = document.getElementById("story-chapters");
  if (storyContainer) {
    story.forEach((item, index) => {
      const row = document.createElement("article");
      row.className = `story-row reveal${index % 2 === 1 ? " story-row--reversed" : ""}`;

      const media = document.createElement("div");
      media.className = "story-media frame-luxury";

      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.caption || item.title;
      img.loading = "lazy";
      media.appendChild(img);

      if (item.caption) {
        const cap = document.createElement("p");
        cap.className = "story-caption";
        cap.textContent = item.caption;
        media.appendChild(cap);
      }

      const copy = document.createElement("div");
      copy.className = "story-copy";

      const meta = document.createElement("div");
      meta.className = "story-chapter-meta";
      meta.textContent = `${item.chapter} · ${item.date}`;

      const title = document.createElement("h3");
      title.className = "story-title";
      title.textContent = item.title;

      const desc = document.createElement("p");
      desc.className = "story-desc";
      desc.textContent = item.description;

      copy.append(meta, title, desc);
      row.append(media, copy);
      storyContainer.appendChild(row);
    });
  }

  // Events
  const eventsContainer = document.getElementById("events-grid");
  if (eventsContainer) {
    events.forEach((ev) => {
      const card = document.createElement("article");
      card.className = `event-card reveal${ev.featured ? " event-card--featured" : ""}`;

      if (ev.image) {
        const img = document.createElement("img");
        img.src = ev.image;
        img.alt = ev.title;
        img.className = "event-card-img";
        img.loading = "lazy";
        card.appendChild(img);
      }

      const body = document.createElement("div");
      body.className = "event-card-body";

      const day = document.createElement("p");
      day.className = "event-day";
      day.textContent = ev.day;

      const title = document.createElement("h3");
      title.className = "event-title";
      title.textContent = ev.title;

      const meta = document.createElement("div");
      meta.className = "event-meta";
      const timeLine = document.createElement("span");
      timeLine.textContent = `Time: ${ev.time}`;
      const locLine = document.createElement("span");
      locLine.textContent = `Location: ${ev.location}`;
      meta.append(timeLine, locLine);

      const desc = document.createElement("p");
      desc.className = "event-desc";
      desc.textContent = ev.description;

      const footer = document.createElement("div");
      footer.className = "event-footer";

      const attire = document.createElement("span");
      attire.className = "attire-badge";
      attire.textContent = ev.attire;

      const calBtn = document.createElement("button");
      calBtn.type = "button";
      calBtn.className = "event-cal-btn";
      calBtn.textContent = "+ Calendar";
      calBtn.addEventListener("click", () => {
        downloadIcs({
          title: `${couple.partnerOne} & ${couple.partnerTwo} · ${ev.title}`,
          description: `${ev.description} (Attire: ${ev.attire})`,
          location: `${ev.location}, ${venue.address}`,
          isoStart: date.isoStart,
          isoEnd: date.isoEnd,
          filename: `${ev.id}-wedding.ics`,
        });
      });

      footer.append(attire, calBtn);
      body.append(day, title, meta, desc, footer);
      card.appendChild(body);
      eventsContainer.appendChild(card);
    });
  }

  // Venue & Palette & Accommodations
  setText("venue-name", venue.name);
  setText("venue-address", venue.address);
  setText("venue-desc", venue.description);
  const venueImg = document.getElementById("venue-img");
  if (venueImg && venue.image) venueImg.src = venue.image;
  const mapsLink = document.getElementById("venue-maps-link");
  if (mapsLink) mapsLink.href = venue.mapsUrl;

  setText("dress-title", venue.dressCodeTitle);
  setText("dress-note", venue.dressCodeNote);

  const swatchContainer = document.getElementById("palette-swatches");
  if (swatchContainer) {
    venue.palette.forEach((swatch) => {
      const item = document.createElement("div");
      item.className = "swatch-item";

      const dot = document.createElement("span");
      dot.className = "swatch-dot";
      dot.style.backgroundColor = swatch.hex;

      const name = document.createElement("span");
      name.className = "swatch-name";
      name.textContent = swatch.name;

      item.append(dot, name);
      swatchContainer.appendChild(item);
    });
  }

  const accList = document.getElementById("accommodation-list");
  if (accList) {
    venue.accommodations.forEach((acc) => {
      const li = document.createElement("li");
      li.className = "accommodation-item";

      const name = document.createElement("p");
      name.className = "accommodation-name";
      name.textContent = acc.name;

      const dist = document.createElement("p");
      dist.className = "accommodation-dist";
      dist.textContent = acc.distance;

      const note = document.createElement("p");
      note.className = "accommodation-note";
      note.textContent = acc.note;

      li.append(name, dist, note);
      accList.appendChild(li);
    });
  }

  // Gallery
  const galleryGrid = document.getElementById("gallery-grid");
  if (galleryGrid) {
    gallery.forEach((photo, idx) => {
      const tile = document.createElement("button");
      tile.type = "button";
      tile.className = "gallery-tile reveal";
      if (photo.span === "tall") tile.classList.add("gallery-tile--tall");
      if (photo.span === "wide") tile.classList.add("gallery-tile--wide");
      tile.setAttribute("aria-label", `View photo: ${photo.caption}`);

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.caption;
      img.loading = "lazy";

      const overlay = document.createElement("div");
      overlay.className = "gallery-tile-overlay";
      const cap = document.createElement("span");
      cap.className = "gallery-tile-caption";
      cap.textContent = photo.caption;
      overlay.appendChild(cap);

      tile.append(img, overlay);
      tile.addEventListener("click", () => openLightbox(idx));
      galleryGrid.appendChild(tile);
    });
  }

  // FAQs
  const faqList = document.getElementById("faq-list");
  if (faqList) {
    faqs.forEach((faq, idx) => {
      const item = document.createElement("div");
      item.className = "faq-item";

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "faq-trigger";
      trigger.setAttribute("aria-expanded", "false");
      trigger.setAttribute("aria-controls", `faq-panel-${idx}`);

      const qSpan = document.createElement("span");
      qSpan.textContent = faq.question;

      const icon = document.createElement("span");
      icon.className = "faq-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = "+";

      trigger.append(qSpan, icon);

      const panel = document.createElement("div");
      panel.className = "faq-panel";
      panel.id = `faq-panel-${idx}`;

      const answer = document.createElement("p");
      answer.className = "faq-answer";
      answer.textContent = faq.answer;

      panel.appendChild(answer);
      item.append(trigger, panel);
      faqList.appendChild(item);
    });
  }

  // RSVP & Footer
  setText("rsvp-deadline", date.rsvpDeadline);
  setText("footer-monogram", couple.monogram);
  setText("footer-date", `${date.displayDate} · ${hero.locationShort}`);
  setText("footer-hashtag", couple.hashtag);
}

/* ==========================================================================
   ENVELOPE WAX SEAL REVEAL
   ========================================================================== */
function initEnvelopeReveal() {
  const curtain = document.getElementById("envelope-curtain");
  const sealBtn = document.getElementById("wax-seal-btn");
  const skipBtn = document.getElementById("skip-intro-btn");
  const musicBtn = document.getElementById("music-toggle-btn");

  if (!curtain) return;

  const openInvitation = (withSound = true) => {
    if (curtain.classList.contains("is-opening")) return;

    const rect = sealBtn ? sealBtn.getBoundingClientRect() : null;
    const originX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const originY = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;

    particles.burst(originX, originY, 44);

    if (withSound) {
      audio.playSealChime();
      const started = audio.start();
      if (started && musicBtn) {
        musicBtn.classList.add("is-playing");
        musicBtn.setAttribute("aria-pressed", "true");
      }
    }

    curtain.classList.add("is-opening");
    document.body.classList.remove("is-locked");

    setTimeout(() => {
      curtain.classList.add("is-hidden");
    }, 1250);
  };

  if (sealBtn) {
    sealBtn.addEventListener("click", () => openInvitation(true));
  }
  if (skipBtn) {
    skipBtn.addEventListener("click", () => openInvitation(false));
  }
}

/* ==========================================================================
   NAVIGATION, MUSIC TOGGLE & MOBILE DRAWER
   ========================================================================== */
function initNavigation() {
  const musicBtn = document.getElementById("music-toggle-btn");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");

  if (musicBtn) {
    musicBtn.addEventListener("click", () => {
      const playing = audio.toggle();
      musicBtn.classList.toggle("is-playing", playing);
      musicBtn.setAttribute("aria-pressed", String(playing));
      showToast(playing ? "Ambient piano music playing" : "Music paused");
    });
  }

  if (mobileMenuBtn && mobileDrawer) {
    const toggleDrawer = (forceClose = false) => {
      const isOpen = forceClose ? false : !mobileDrawer.classList.contains("is-open");
      mobileDrawer.classList.toggle("is-open", isOpen);
      mobileDrawer.setAttribute("aria-hidden", String(!isOpen));
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    };

    mobileMenuBtn.addEventListener("click", () => toggleDrawer());
    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => toggleDrawer(true));
    });
  }

  // Highlight active section on scroll
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = Array.from(navLinks)
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );

  sections.forEach((sec) => observer.observe(sec));
}

/* ==========================================================================
   LIVE COUNTDOWN TIMER
   ========================================================================== */
function initCountdown() {
  const targetTime = new Date(WEDDING_CONFIG.date.isoStart).getTime();
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");

  if (!daysEl || Number.isNaN(targetTime)) return;

  const update = () => {
    const now = Date.now();
    const diff = Math.max(0, targetTime - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(days).padStart(3, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minsEl.textContent = String(mins).padStart(2, "0");
    secsEl.textContent = String(secs).padStart(2, "0");
  };

  update();
  setInterval(update, 1000);
}

/* ==========================================================================
   SCROLL REVEAL ANIMATION
   ========================================================================== */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ==========================================================================
   GALLERY LIGHTBOX
   ========================================================================== */
function initGalleryLightbox() {
  const lightbox = document.getElementById("lightbox");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  if (!lightbox) return;

  closeBtn?.addEventListener("click", closeLightbox);
  prevBtn?.addEventListener("click", () => stepLightbox(-1));
  nextBtn?.addEventListener("click", () => stepLightbox(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });
}

function openLightbox(index) {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;
  lastFocusedElement = document.activeElement;
  currentGalleryIndex = index;
  renderLightboxImage();
  lightbox.hidden = false;
  document.getElementById("lightbox-close")?.focus();
}

function closeLightbox() {
  const lightbox = document.getElementById("lightbox");
  if (!lightbox) return;
  lightbox.hidden = true;
  if (lastFocusedElement) lastFocusedElement.focus();
}

function stepLightbox(delta) {
  const total = WEDDING_CONFIG.gallery.length;
  currentGalleryIndex = (currentGalleryIndex + delta + total) % total;
  renderLightboxImage();
}

function renderLightboxImage() {
  const item = WEDDING_CONFIG.gallery[currentGalleryIndex];
  const img = document.getElementById("lightbox-img");
  const caption = document.getElementById("lightbox-caption");
  if (img && item) {
    img.src = item.src;
    img.alt = item.caption;
  }
  if (caption && item) {
    caption.textContent = item.caption;
  }
}

/* ==========================================================================
   FAQ ACCORDION
   ========================================================================== */
function initFaqAccordion() {
  const triggers = document.querySelectorAll(".faq-trigger");
  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const panel = item?.querySelector(".faq-panel");
      if (!item || !panel) return;

      const isOpen = item.classList.contains("is-open");

      // Close others for clean editorial rhythm
      document.querySelectorAll(".faq-item.is-open").forEach((openItem) => {
        if (openItem === item) return;
        openItem.classList.remove("is-open");
        openItem.querySelector(".faq-trigger")?.setAttribute("aria-expanded", "false");
        const openPanel = openItem.querySelector(".faq-panel");
        if (openPanel) openPanel.style.maxHeight = null;
      });

      item.classList.toggle("is-open", !isOpen);
      btn.setAttribute("aria-expanded", String(!isOpen));
      panel.style.maxHeight = !isOpen ? `${panel.scrollHeight}px` : null;
    });
  });
}

/* ==========================================================================
   INTERACTIVE RSVP FORM + LOCAL PERSISTENCE + WHATSAPP
   ========================================================================== */
function initRsvp() {
  const form = document.getElementById("rsvp-form");
  const confirmedBox = document.getElementById("rsvp-confirmed");
  const attendingDetails = document.getElementById("attending-details");
  const guestInput = document.getElementById("guest-count-input");
  const minusBtn = document.getElementById("guest-minus");
  const plusBtn = document.getElementById("guest-plus");
  const errorEl = document.getElementById("rsvp-error");
  const editBtn = document.getElementById("edit-rsvp-btn");
  const whatsappBtn = document.getElementById("whatsapp-rsvp-btn");

  if (!form || !confirmedBox) return;

  // Attendance radio toggle
  form.querySelectorAll('input[name="attending"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      const isAttending = form.querySelector('input[name="attending"]:checked')?.value === "yes";
      if (attendingDetails) attendingDetails.hidden = !isAttending;
    });
  });

  // Guest count stepper
  minusBtn?.addEventListener("click", () => {
    const val = Number(guestInput.value || 1);
    if (val > 1) guestInput.value = String(val - 1);
  });

  plusBtn?.addEventListener("click", () => {
    const val = Number(guestInput.value || 1);
    if (val < 6) guestInput.value = String(val + 1);
  });

  // Restore saved RSVP if present
  try {
    const savedRaw = localStorage.getItem(RSVP_STORAGE_KEY);
    if (savedRaw) {
      const saved = JSON.parse(savedRaw);
      renderConfirmedRsvp(saved);
    }
  } catch {
    // Ignore storage parse failures
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (errorEl) errorEl.textContent = "";

    const name = document.getElementById("rsvp-name")?.value.trim() || "";
    const email = document.getElementById("rsvp-email")?.value.trim() || "";
    const attending = form.querySelector('input[name="attending"]:checked')?.value === "yes";

    if (!name) {
      if (errorEl) errorEl.textContent = "Please enter your name(s) so we know who is replying.";
      document.getElementById("rsvp-name")?.focus();
      return;
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (errorEl) errorEl.textContent = "Please provide a valid email address for weekend updates.";
      document.getElementById("rsvp-email")?.focus();
      return;
    }

    const selectedEvents = Array.from(form.querySelectorAll('input[name="events"]:checked')).map(
      (cb) => cb.value
    );

    const payload = {
      name,
      email,
      attending,
      guests: attending ? Number(guestInput?.value || 1) : 0,
      events: attending ? selectedEvents : [],
      dietary: attending ? document.getElementById("rsvp-dietary")?.value.trim() || "None" : "",
      song: attending ? document.getElementById("rsvp-song")?.value.trim() || "" : "",
      note: document.getElementById("rsvp-note")?.value.trim() || "",
      submittedAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Safe fallback if storage disabled
    }

    renderConfirmedRsvp(payload);
    particles.burst(window.innerWidth / 2, window.innerHeight * 0.55, 48);
    showToast(attending ? "Your RSVP is confirmed. See you in Lake Como!" : "Your response has been saved.");
  });

  editBtn?.addEventListener("click", () => {
    confirmedBox.hidden = true;
    form.hidden = false;
  });

  whatsappBtn?.addEventListener("click", () => {
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(RSVP_STORAGE_KEY) || "null");
    } catch {
      saved = null;
    }
    if (!saved) return;

    const { couple, date } = WEDDING_CONFIG;
    const lines = [
      `Wedding RSVP for ${couple.partnerOne} & ${couple.partnerTwo} (${date.displayDate})`,
      `Guest(s): ${saved.name}`,
      `Status: ${saved.attending ? `Joyfully Attending (${saved.guests} guest${saved.guests > 1 ? "s" : ""})` : "Regretfully Unable to Attend"}`,
    ];
    if (saved.attending && saved.events.length) {
      lines.push(`Events: ${saved.events.join(", ")}`);
    }
    if (saved.dietary && saved.dietary !== "None") {
      lines.push(`Dietary: ${saved.dietary}`);
    }
    if (saved.song) {
      lines.push(`Song Request: ${saved.song}`);
    }
    if (saved.note) {
      lines.push(`Note: ${saved.note}`);
    }

    const digits = (couple.whatsappNumber || "").replace(/\D/g, "");
    const base = digits ? `https://wa.me/${digits}` : "https://wa.me/";
    window.open(`${base}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
  });

  function renderConfirmedRsvp(data) {
    form.hidden = true;
    confirmedBox.hidden = false;

    const title = document.getElementById("confirmed-title");
    const summary = document.getElementById("confirmed-summary");
    const ticket = document.getElementById("confirmed-ticket");

    if (title) {
      title.textContent = data.attending
        ? `We Cannot Wait to Celebrate With You, ${data.name}`
        : `You Will Be Missed, ${data.name}`;
    }

    if (summary) {
      summary.textContent = data.attending
        ? `Your seats are lovingly reserved for ${WEDDING_CONFIG.date.displayDate} at ${WEDDING_CONFIG.venue.name}.`
        : "Thank you for letting us know, we will be raising a glass to you from Lake Como.";
    }

    if (ticket) {
      ticket.replaceChildren();
      const rows = [
        ["Guest(s)", data.name],
        ["Response", data.attending ? `Joyfully Attending · ${data.guests} Guest(s)` : "Regretfully Declined"],
      ];
      if (data.attending && data.events?.length) {
        rows.push(["Events", data.events.join(", ")]);
      }
      if (data.attending && data.dietary && data.dietary !== "None") {
        rows.push(["Dietary Notes", data.dietary]);
      }
      if (data.song) {
        rows.push(["Dance Floor Song", data.song]);
      }
      if (data.note) {
        rows.push(["Personal Note", data.note]);
      }

      rows.forEach(([label, value]) => {
        const p = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = `${label}: `;
        p.append(strong, document.createTextNode(value));
        ticket.appendChild(p);
      });
    }
  }
}

/* ==========================================================================
   CALENDAR (.ICS) DOWNLOAD HELPER
   ========================================================================== */
function initCalendarButtons() {
  const { couple, date, venue } = WEDDING_CONFIG;
  const calData = {
    title: `${couple.partnerOne} & ${couple.partnerTwo} Wedding`,
    description: `Join us at ${venue.name} to celebrate the marriage of ${couple.partnerOneFull} & ${couple.partnerTwoFull}.`,
    location: `${venue.name}, ${venue.address}`,
    isoStart: date.isoStart,
    isoEnd: date.isoEnd,
    filename: "elena-and-julian-wedding.ics",
  };

  document.getElementById("hero-calendar-btn")?.addEventListener("click", () => downloadIcs(calData));
  document.getElementById("confirmed-calendar-btn")?.addEventListener("click", () => downloadIcs(calData));
}

function downloadIcs({ title, description, location, isoStart, isoEnd, filename }) {
  const formatUtc = (iso) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${Date.now()}@wedding-invite`,
    `DTSTAMP:${formatUtc(new Date().toISOString())}`,
    `DTSTART:${formatUtc(isoStart)}`,
    `DTEND:${formatUtc(isoEnd)}`,
    `SUMMARY:${title}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  showToast("Calendar invitation downloaded (.ics)");
}

/* ==========================================================================
   UTILITIES
   ========================================================================== */
function setText(id, value) {
  const el = document.getElementById(id);
  if (el && value !== undefined) el.textContent = value;
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
}
})();
