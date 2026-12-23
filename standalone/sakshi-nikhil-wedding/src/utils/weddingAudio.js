/**
 * Coordinated Two-Part Wedding Audio Controller
 *
 * Stage 1 (`Reel`): `/assets/audio/reel-intro.m4a` (initial opening chant from Reel)
 *   - Begins immediately on the visitor's click/tap on the envelope wax seal / button.
 *   - Accompanies the envelope-opening animation and smoothly fades out & stops completely
 *     as the envelope transition completes — never overlaps with Stage 2.
 *
 * Stage 2 (`padharo`): `/assets/audio/padharo-segment.m4a`
 *   - Pre-trimmed sample-accurately to the exact 00:56.000 -> 01:25.000 (29.000s) segment.
 *   - Begins automatically right after the envelope-opening animation completes and `Reel`
 *     has fully stopped.
 *   - Plays exactly once (29.000s) with gentle edge fades and stops cleanly.
 *
 * Uses Web Audio API (single AudioContext unlocked synchronously on the click gesture) so
 * iOS Safari & Android Chrome never block Stage 2 after the ~5s envelope animation and real
 * gain fades work even where HTMLAudioElement.volume is read-only. Falls back cleanly to
 * HTMLAudioElement if Web Audio decoding is unavailable.
 */

const BASE = (typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.BASE_URL) || '/';

export const WEDDING_AUDIO_URLS = {
  reel: `${BASE}assets/audio/reel-intro.m4a`,
  padharo: `${BASE}assets/audio/padharo-segment.m4a`,
};

const PADHARO_DURATION_SEC = 29.0;
const REEL_FADE_OUT_SEC = 0.48;
const PADHARO_FADE_IN_SEC = 0.2;
const PADHARO_FADE_OUT_SEC = 0.7;

let state = 'idle'; // 'idle' | 'reel' | 'fading' | 'padharo' | 'ended'
let muted = false;
const muteListeners = new Set();
let audioCtx = null;
let masterGain = null;
let reelBufferPromise = null;
let padharoBufferPromise = null;
let reelArrayBufferPromise = null;
let padharoArrayBufferPromise = null;

let activeReelSource = null;
let activeReelGain = null;
let activePadharoSource = null;
let activePadharoGain = null;
let activeReelEl = null;
let activePadharoEl = null;
let fallbackFadeTimer = null;
let padharoStopTimer = null;
let usingFallback = false;

function getAudioContextConstructor() {
  if (typeof window === 'undefined') return null;
  return window.AudioContext || window.webkitAudioContext || null;
}

function enablePlaybackAudioSession() {
  try {
    if (typeof navigator !== 'undefined' && navigator.audioSession) {
      navigator.audioSession.type = 'playback';
    }
  } catch {
    // Ignore on browsers that do not expose mutable audioSession
  }
}

function fetchArrayBufferOnce(url, key) {
  if (key === 'reel') {
    if (!reelArrayBufferPromise) {
      reelArrayBufferPromise = fetch(url, { cache: 'force-cache' })
        .then((res) => (res.ok ? res.arrayBuffer() : null))
        .catch(() => null);
    }
    return reelArrayBufferPromise;
  }
  if (!padharoArrayBufferPromise) {
    padharoArrayBufferPromise = fetch(url, { cache: 'force-cache' })
      .then((res) => (res.ok ? res.arrayBuffer() : null))
      .catch(() => null);
  }
  return padharoArrayBufferPromise;
}

function ensureAudioContext() {
  if (audioCtx) return audioCtx;
  const Ctor = getAudioContextConstructor();
  if (!Ctor) return null;
  try {
    audioCtx = new Ctor();
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(muted ? 0 : 1, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);
    return audioCtx;
  } catch {
    return null;
  }
}

function getMasterDestination(ctx) {
  if (!masterGain) {
    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(muted ? 0 : 1, ctx.currentTime);
    masterGain.connect(ctx.destination);
  }
  return masterGain;
}

function notifyMuteListeners() {
  muteListeners.forEach((fn) => {
    try {
      fn(muted);
    } catch {
      // Ignore subscriber errors
    }
  });
}

function applyMuteState() {
  if (audioCtx && masterGain) {
    try {
      const now = audioCtx.currentTime;
      masterGain.gain.cancelScheduledValues(now);
      masterGain.gain.setValueAtTime(masterGain.gain.value, now);
      masterGain.gain.linearRampToValueAtTime(muted ? 0 : 1, now + 0.08);
    } catch {
      // Ignore
    }
  }
  if (activeReelEl) {
    try {
      activeReelEl.muted = muted;
    } catch {
      // Ignore
    }
  }
  if (activePadharoEl) {
    try {
      activePadharoEl.muted = muted;
    } catch {
      // Ignore
    }
  }
}

export function isWeddingAudioMuted() {
  return muted;
}

export function setWeddingAudioMuted(nextMuted) {
  const normalized = Boolean(nextMuted);
  if (muted === normalized) return muted;
  muted = normalized;
  applyMuteState();
  notifyMuteListeners();
  return muted;
}

export function toggleWeddingAudioMute() {
  return setWeddingAudioMuted(!muted);
}

export function subscribeWeddingAudioMute(listener) {
  muteListeners.add(listener);
  return () => {
    muteListeners.delete(listener);
  };
}

function unlockContextSync(ctx) {
  try {
    if (ctx.state === 'suspended') {
      const p = ctx.resume();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
    // Silent 1-frame buffer guarantees iOS WebKit unlocks the audio graph inside this click
    const silent = ctx.createBuffer(1, 1, ctx.sampleRate);
    const src = ctx.createBufferSource();
    src.buffer = silent;
    src.connect(ctx.destination);
    src.start(0);
  } catch {
    // Non-fatal
  }
}

function decodeBufferOnce(ctx, url, key) {
  const existing = key === 'reel' ? reelBufferPromise : padharoBufferPromise;
  if (existing) return existing;

  const p = fetchArrayBufferOnce(url, key)
    .then((ab) => {
      if (!ab || !ctx) return null;
      // Slice creates an independent copy so decodeAudioData never detaches the cached buffer
      return ctx.decodeAudioData(ab.slice(0));
    })
    .catch(() => null);

  if (key === 'reel') {
    reelBufferPromise = p;
  } else {
    padharoBufferPromise = p;
  }
  return p;
}

function clearTimers() {
  if (fallbackFadeTimer) {
    window.clearInterval(fallbackFadeTimer);
    fallbackFadeTimer = null;
  }
  if (padharoStopTimer) {
    window.clearTimeout(padharoStopTimer);
    padharoStopTimer = null;
  }
}

function stopReelImmediately() {
  if (fallbackFadeTimer) {
    window.clearInterval(fallbackFadeTimer);
    fallbackFadeTimer = null;
  }
  if (activeReelSource) {
    try {
      activeReelSource.onended = null;
      activeReelSource.stop();
    } catch {
      // Already stopped
    }
    try {
      activeReelSource.disconnect();
    } catch {
      // Ignore
    }
    activeReelSource = null;
  }
  if (activeReelGain) {
    try {
      activeReelGain.disconnect();
    } catch {
      // Ignore
    }
    activeReelGain = null;
  }
  if (activeReelEl) {
    try {
      activeReelEl.pause();
      activeReelEl.currentTime = 0;
    } catch {
      // Ignore
    }
  }
}

function stopPadharoImmediately() {
  if (padharoStopTimer) {
    window.clearTimeout(padharoStopTimer);
    padharoStopTimer = null;
  }
  if (activePadharoSource) {
    try {
      activePadharoSource.onended = null;
      activePadharoSource.stop();
    } catch {
      // Already stopped
    }
    try {
      activePadharoSource.disconnect();
    } catch {
      // Ignore
    }
    activePadharoSource = null;
  }
  if (activePadharoGain) {
    try {
      activePadharoGain.disconnect();
    } catch {
      // Ignore
    }
    activePadharoGain = null;
  }
  if (activePadharoEl) {
    try {
      activePadharoEl.pause();
      activePadharoEl.currentTime = 0;
    } catch {
      // Ignore
    }
  }
}

function ensureFallbackElements() {
  if (typeof Audio === 'undefined') return;
  if (!activeReelEl) {
    activeReelEl = new Audio(WEDDING_AUDIO_URLS.reel);
    activeReelEl.preload = 'auto';
    activeReelEl.playsInline = true;
    activeReelEl.muted = muted;
  }
  if (!activePadharoEl) {
    activePadharoEl = new Audio(WEDDING_AUDIO_URLS.padharo);
    activePadharoEl.preload = 'auto';
    activePadharoEl.playsInline = true;
    activePadharoEl.muted = muted;
  }
}

function playReelFallback() {
  usingFallback = true;
  ensureFallbackElements();
  if (!activeReelEl || state !== 'reel') return;
  try {
    activeReelEl.currentTime = 0;
    activeReelEl.volume = 1;
    const p = activeReelEl.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  } catch {
    // Non-fatal
  }
}

function playPadharoFallback() {
  ensureFallbackElements();
  if (!activePadharoEl || state !== 'padharo') return;
  try {
    activePadharoEl.currentTime = 0;
    activePadharoEl.volume = 1;
    activePadharoEl.onended = () => {
      state = 'ended';
    };
    const p = activePadharoEl.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
    // Hard cap at exactly 29.000s (00:56 -> 01:25)
    padharoStopTimer = window.setTimeout(() => {
      stopPadharoImmediately();
      state = 'ended';
    }, PADHARO_DURATION_SEC * 1000);
  } catch {
    state = 'ended';
  }
}

/**
 * Preload both small audio segments in parallel so Stage 1 starts immediately on tap
 * and Stage 2 transitions with zero network delay. Only Stage 1 (`reel`) is decoded
 * eagerly on mount; `padharo` decodes inside the tap handler while `Reel` plays (~5s),
 * keeping initial page-load CPU and memory lightweight on mobile devices.
 */
export function preloadWeddingAudio() {
  if (typeof window === 'undefined') return;
  fetchArrayBufferOnce(WEDDING_AUDIO_URLS.reel, 'reel');
  fetchArrayBufferOnce(WEDDING_AUDIO_URLS.padharo, 'padharo');
  const ctx = ensureAudioContext();
  if (ctx) {
    decodeBufferOnce(ctx, WEDDING_AUDIO_URLS.reel, 'reel');
  } else {
    ensureFallbackElements();
  }
}

/**
 * Stage 1 — Start `Reel` synchronously from the envelope wax seal click handler.
 * Guarded so repeated taps, re-renders, or later monogram clicks never duplicate or restart.
 */
export function startEnvelopeAudio() {
  if (state !== 'idle') return;
  state = 'reel';

  enablePlaybackAudioSession();
  const ctx = ensureAudioContext();

  if (!ctx) {
    // Unlock fallback padharo element during this user gesture
    ensureFallbackElements();
    if (activePadharoEl) {
      try {
        activePadharoEl.load();
      } catch {
        // Ignore
      }
    }
    playReelFallback();
    return;
  }

  unlockContextSync(ctx);
  // Kick off padharo decoding right away so it is ready before Stage 5 ends
  decodeBufferOnce(ctx, WEDDING_AUDIO_URLS.padharo, 'padharo');

  decodeBufferOnce(ctx, WEDDING_AUDIO_URLS.reel, 'reel').then((buffer) => {
    if (state !== 'reel') return;
    if (!buffer) {
      playReelFallback();
      return;
    }
    try {
      stopReelImmediately();
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      source.buffer = buffer;

      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(1.0, now + 0.04);

      source.connect(gain);
      gain.connect(getMasterDestination(ctx));
      source.onended = () => {
        if (activeReelSource === source) {
          activeReelSource = null;
          activeReelGain = null;
        }
      };

      activeReelSource = source;
      activeReelGain = gain;
      source.start(now, 0);
    } catch {
      playReelFallback();
    }
  });
}

/**
 * Smoothly fade out `Reel` during the final moments of the envelope bridge zoom so
 * it finishes quietly right as the envelope animation completes (zero abrupt cut or overlap).
 */
export function fadeOutEnvelopeAudio(durationSec = REEL_FADE_OUT_SEC) {
  if (state !== 'reel') return;
  state = 'fading';

  if (audioCtx && activeReelGain && activeReelSource) {
    try {
      const now = audioCtx.currentTime;
      const safeDur = Math.max(0.05, durationSec);
      activeReelGain.gain.cancelScheduledValues(now);
      activeReelGain.gain.setValueAtTime(Math.max(activeReelGain.gain.value, 0.0001), now);
      activeReelGain.gain.linearRampToValueAtTime(0.0001, now + safeDur);
      const srcToStop = activeReelSource;
      srcToStop.stop(now + safeDur + 0.02);
      // Keep activeReelSource referenced so startPadharoSegment() can hard-stop it
      // immediately if the tab was throttled during the fade.
    } catch {
      stopReelImmediately();
    }
    return;
  }

  if (usingFallback && activeReelEl && !activeReelEl.paused) {
    const startVol = activeReelEl.volume || 1;
    const steps = 10;
    const stepMs = Math.max(20, (durationSec * 1000) / steps);
    let count = 0;
    fallbackFadeTimer = window.setInterval(() => {
      count += 1;
      if (!activeReelEl) {
        stopReelImmediately();
        return;
      }
      const next = Math.max(0, startVol * (1 - count / steps));
      try {
        activeReelEl.volume = next;
      } catch {
        // iOS read-only volume
      }
      if (count >= steps) {
        stopReelImmediately();
      }
    }, stepMs);
    return;
  }

  stopReelImmediately();
}

/**
 * Stage 2 — Automatically stop/clean up `Reel` completely and start the exact
 * `padharo` segment (00:56.000 -> 01:25.000, 29.000s total).
 */
export function startPadharoSegment() {
  if (state === 'padharo' || state === 'ended') return;
  stopReelImmediately();
  state = 'padharo';

  const ctx = audioCtx;
  if (!ctx || usingFallback) {
    playPadharoFallback();
    return;
  }

  try {
    if (ctx.state === 'suspended') {
      const p = ctx.resume();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    }
  } catch {
    // Non-fatal
  }

  decodeBufferOnce(ctx, WEDDING_AUDIO_URLS.padharo, 'padharo').then((buffer) => {
    if (state !== 'padharo') return;
    if (!buffer) {
      playPadharoFallback();
      return;
    }
    try {
      stopPadharoImmediately();
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      source.buffer = buffer;

      const playDur = Math.min(buffer.duration, PADHARO_DURATION_SEC);
      const now = ctx.currentTime;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(1.0, now + PADHARO_FADE_IN_SEC);
      if (playDur > PADHARO_FADE_IN_SEC + PADHARO_FADE_OUT_SEC) {
        gain.gain.setValueAtTime(1.0, now + playDur - PADHARO_FADE_OUT_SEC);
        gain.gain.linearRampToValueAtTime(0.0001, now + playDur);
      }

      source.connect(gain);
      gain.connect(getMasterDestination(ctx));
      source.onended = () => {
        if (activePadharoSource === source) {
          activePadharoSource = null;
          activePadharoGain = null;
          if (state === 'padharo') state = 'ended';
        }
      };

      activePadharoSource = source;
      activePadharoGain = gain;
      source.start(now, 0, playDur);
    } catch {
      playPadharoFallback();
    }
  });
}

/**
 * Clean up all audio playback (e.g. if the entire invitation route unmounts).
 */
export function disposeWeddingAudio() {
  clearTimers();
  stopReelImmediately();
  stopPadharoImmediately();
  state = 'idle';
  muted = false;
  usingFallback = false;
  applyMuteState();
  notifyMuteListeners();
}

/**
 * Read-only snapshot useful for automated QA verification.
 */
export function getWeddingAudioState() {
  return {
    state,
    muted,
    contextState: audioCtx ? audioCtx.state : 'none',
    reelPlaying: Boolean(activeReelSource || (activeReelEl && !activeReelEl.paused)),
    padharoPlaying: Boolean(activePadharoSource || (activePadharoEl && !activePadharoEl.paused)),
    usingFallback,
  };
}
