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
 *   - Continuously loops the exact 29.000s segment with a smooth 450ms crossfade between
 *     the end (01:25) and beginning (00:56) so there is zero click, silence, or abrupt jump.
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
const PADHARO_INITIAL_FADE_IN_SEC = 0.24;
const PADHARO_CROSSFADE_SEC = 0.45; // Smooth 450ms loop crossfade (01:25 -> 00:56)
const SCHEDULE_AHEAD_SEC = 1.2;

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
const activePadharoNodes = new Set();
let activeReelEl = null;
let activePadharoEl = null;
let fallbackFadeTimer = null;
let loopTimer = null;
let fallbackEndedHandler = null;
let padharoBufferCached = null;
let nextCycleStartTime = 0;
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
  if (loopTimer) {
    window.clearTimeout(loopTimer);
    loopTimer = null;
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
  if (loopTimer) {
    window.clearTimeout(loopTimer);
    loopTimer = null;
  }
  activePadharoNodes.forEach(({ source, gain }) => {
    try {
      source.onended = null;
      source.stop();
    } catch {
      // Already stopped
    }
    try {
      source.disconnect();
    } catch {
      // Ignore
    }
    try {
      gain.disconnect();
    } catch {
      // Ignore
    }
  });
  activePadharoNodes.clear();
  nextCycleStartTime = 0;
  if (activePadharoEl) {
    if (fallbackEndedHandler) {
      activePadharoEl.removeEventListener('ended', fallbackEndedHandler);
      fallbackEndedHandler = null;
    }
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
    if (fallbackEndedHandler) {
      activePadharoEl.removeEventListener('ended', fallbackEndedHandler);
    }
    // Loop continuously across the pre-trimmed 00:56 -> 01:25 segment
    activePadharoEl.loop = false;
    activePadharoEl.currentTime = 0;
    activePadharoEl.volume = 1;
    fallbackEndedHandler = () => {
      if (state !== 'padharo' || !activePadharoEl) return;
      try {
        activePadharoEl.currentTime = 0;
        const retry = activePadharoEl.play();
        if (retry && typeof retry.catch === 'function') retry.catch(() => {});
      } catch {
        // Non-fatal
      }
    };
    activePadharoEl.addEventListener('ended', fallbackEndedHandler);
    const p = activePadharoEl.play();
    if (p && typeof p.catch === 'function') p.catch(() => {});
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

function schedulePadharoCycle(ctx, buffer, startAt, isFirstCycle) {
  if (state !== 'padharo' || !ctx || !buffer) return;
  try {
    const playDur = Math.min(buffer.duration, PADHARO_DURATION_SEC);
    const fadeIn = isFirstCycle ? PADHARO_INITIAL_FADE_IN_SEC : PADHARO_CROSSFADE_SEC;
    const fadeOut = PADHARO_CROSSFADE_SEC;
    const effectiveStart = Math.max(startAt, ctx.currentTime + 0.01);

    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    source.buffer = buffer;

    gain.gain.setValueAtTime(0.0001, effectiveStart);
    gain.gain.linearRampToValueAtTime(1.0, effectiveStart + fadeIn);
    if (playDur > fadeIn + fadeOut) {
      gain.gain.setValueAtTime(1.0, effectiveStart + playDur - fadeOut);
      gain.gain.linearRampToValueAtTime(0.0001, effectiveStart + playDur);
    }

    source.connect(gain);
    gain.connect(getMasterDestination(ctx));

    const entry = { source, gain };
    activePadharoNodes.add(entry);
    source.onended = () => {
      activePadharoNodes.delete(entry);
      try {
        source.disconnect();
        gain.disconnect();
      } catch {
        // Ignore
      }
    };

    source.start(effectiveStart, 0, playDur);

    // Next overlapping cycle starts exactly PADHARO_CROSSFADE_SEC before this one ends
    nextCycleStartTime = effectiveStart + Math.max(1, playDur - PADHARO_CROSSFADE_SEC);
    const delayMs = Math.max(
      250,
      (nextCycleStartTime - ctx.currentTime - SCHEDULE_AHEAD_SEC) * 1000
    );
    if (loopTimer) window.clearTimeout(loopTimer);
    loopTimer = window.setTimeout(() => {
      loopTimer = null;
      if (state === 'padharo' && padharoBufferCached) {
        schedulePadharoCycle(ctx, padharoBufferCached, nextCycleStartTime, false);
      }
    }, delayMs);
  } catch {
    playPadharoFallback();
  }
}

/**
 * Stage 2 — Automatically stop/clean up `Reel` completely and smoothly crossfade-loop
 * the exact `padharo` segment (00:56.000 -> 01:25.000, 29.000s total).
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
    stopPadharoImmediately();
    padharoBufferCached = buffer;
    schedulePadharoCycle(ctx, buffer, ctx.currentTime, true);
  });
}

/**
 * Clean up all audio playback (e.g. if the entire invitation route unmounts).
 */
export function disposeWeddingAudio() {
  clearTimers();
  stopReelImmediately();
  stopPadharoImmediately();
  padharoBufferCached = null;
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
    padharoPlaying: Boolean(activePadharoNodes.size > 0 || (activePadharoEl && !activePadharoEl.paused)),
    activePadharoCount: activePadharoNodes.size,
    usingFallback,
  };
}
