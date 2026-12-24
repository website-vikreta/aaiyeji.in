import { useEffect, useRef, useState } from 'react';
import { useAnimate } from 'framer-motion';
import { ROYAL_ASSETS } from '../../data/royalAssets';
import {
  fadeOutEnvelopeAudio,
  preloadWeddingAudio,
  startEnvelopeAudio,
  startPadharoSegment,
} from '../../utils/weddingAudio';
import WaxSeal from './WaxSeal';

/**
 * Preserved 4-Flap Physical SVG Envelope with Strictly Separated Layers:
 *
 *  - Layer A (`.env-layer-geometry`): Outer envelope body, 4 hinged SVG flaps, and the
 *    physical ivory card sheet + antique-gold borders. ONLY Layer A rotates -90deg during
 *    the horizontal-to-vertical transformation!
 *  - Layer B (`.env-layer-typography`): Independent upright sibling DOM layer containing
 *    "The Jain Family Cordially Invites You to the Wedding Ceremony of", "Sakshi & Nikhil", and
 *    "Gwalior, Madhya Pradesh" (date intentionally concealed until the scratch-to-reveal
 *    plaque in the Hero!). Never inherits rotation (`0deg` at every frame!).
 *  - Layer C (`.env-layer-decor`): Upright ornamental hairline, diamond, and S & N monogram.
 *
 *  - Zero "Skip Intro" or bypass shortcut anywhere.
 */
export default function RoyalEnvelope({ onOpened, language = 'hi' }) {
  const isHi = language === 'hi';
  const envCopy = {
    eyebrow: isHi ? 'शाही विवाह निमंत्रण' : 'A Royal Wedding Invitation',
    bride: isHi ? 'साक्षी' : 'Sakshi',
    groom: isHi ? 'निखिल' : 'Nikhil',
    kicker: isHi
      ? 'जैन परिवार का स्नेहिल आमंत्रण'
      : 'The Jain Family Cordially Invites You to the Wedding Ceremony of',
    place: isHi ? 'ग्वालियर, मध्य प्रदेश' : 'Gwalior, Madhya Pradesh',
    cta: isHi ? 'शाही मोहर पर टैप कर खोलें' : 'Tap the Royal Seal to Open',
  };
  const [scope, animate] = useAnimate();
  const [busy, setBusy] = useState(false);
  const startedRef = useRef(false);
  const mountedRef = useRef(true);
  const fadeTimerRef = useRef(null);

  useEffect(() => {
    mountedRef.current = true;
    preloadWeddingAudio();
    return () => {
      mountedRef.current = false;
      if (fadeTimerRef.current) {
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    };
  }, []);

  const handleOpen = async () => {
    if (startedRef.current) return;
    startedRef.current = true;
    setBusy(true);

    // Stage 1 — Start Reel audio synchronously inside this click gesture
    startEnvelopeAudio();

    try {
      const ease = [0.22, 1, 0.36, 1];
      const isNarrow = window.innerWidth < 520;
      const rotScale = isNarrow ? 0.84 : 0.96;

      // Phase B — Wax seal releases gently; header & tap label fade in unison
      await animate([
        ['.env-header', { opacity: 0, y: -10 }, { duration: 0.32, ease }],
        ['.env-footer-bar', { opacity: 0, y: 10 }, { duration: 0.3, at: '<', ease }],
        [
          '.env-seal-holder',
          { opacity: 0, scale: 1.06, y: -6 },
          { duration: 0.38, at: 0.04, ease },
        ],
        ['.env-card-paper', { opacity: 1 }, { duration: 0.14, at: 0.24, ease }],
      ]);
      if (!mountedRef.current) return;

      // Phases C, D & E — Continuous flowing flap choreography with zero stop-start hitches
      await animate([
        ['.env-flap--top', { rotateX: 174 }, { duration: 0.62, ease }],
        ['.env-flap--left', { rotateY: -168 }, { duration: 0.58, at: 0.44, ease }],
        ['.env-flap--right', { rotateY: 168 }, { duration: 0.58, at: 0.52, ease }],
        ['.env-flap--bottom', { rotateX: -170 }, { duration: 0.6, at: 0.92, ease }],
        ['.env-upright-overlay', { opacity: 1 }, { duration: 0.36, at: 1.28, ease }],
      ]);
      if (!mountedRef.current) return;

      // Promote emerging card & upright typography cleanly above opened flaps before lifting
      const cardEl = scope.current?.querySelector('.env-card-paper');
      const uprightEl = scope.current?.querySelector('.env-upright-overlay');
      if (cardEl) cardEl.style.zIndex = '6';
      if (uprightEl) uprightEl.style.zIndex = '9';

      // Stage 3 — Inner ivory card paper + upright typography lift smoothly in exact unison
      await animate([
        ['.env-card-paper', { y: -18, scale: 1.04, z: 2 }, { duration: 0.56, ease }],
        ['.env-upright-overlay', { y: -18, scale: 1.02 }, { duration: 0.56, at: '<', ease }],
        ['.env-card-paper__shadow', { opacity: 1 }, { duration: 0.48, at: '<', ease }],
      ]);
      if (!mountedRef.current) return;

      // Stage 4 — Horizontal-to-Vertical Transformation with locked duration & easing:
      //   ONLY Layer A (`.env-layer-geometry`) rotates -90deg so the physical paper outline,
      //   borders, and flaps turn from horizontal to vertical!
      //   Layer B (`.env-layer-typography`) & Layer C (`.env-layer-decor`) stay 100% upright.
      await animate([
        ['.env-layer-geometry', { rotateZ: -90, scale: rotScale }, { duration: 0.84, ease }],
        ['.env-card-paper', { y: 0, scale: 1.04, z: 2 }, { duration: 0.84, at: '<', ease }],
        [
          '.env-upright-overlay',
          { y: 0, scale: isNarrow ? 0.94 : 1 },
          { duration: 0.84, at: '<', ease },
        ],
        ['.env-flaps-group', { opacity: 0.16 }, { duration: 0.62, at: 0.22, ease }],
      ]);
      if (!mountedRef.current) return;

      // Stage 5 — Expand the vertical paper into the matching warm sandstone Hero backdrop.
      //           Smoothly fade out Reel over the final 0.46s so it finishes before padharo starts.
      fadeTimerRef.current = window.setTimeout(() => {
        fadeTimerRef.current = null;
        fadeOutEnvelopeAudio(0.46);
      }, 340);

      await animate([
        ['.env-flaps-group', { opacity: 0 }, { duration: 0.34, ease }],
        ['.env-body-frame', { opacity: 0 }, { duration: 0.34, at: '<', ease }],
        [
          '.env-layer-geometry',
          { rotateZ: -90, scale: isNarrow ? 2.65 : 3.05 },
          { duration: 0.84, at: '<', ease },
        ],
        [
          '.env-upright-overlay',
          { y: isNarrow ? -44 : -34, opacity: 0 },
          { duration: 0.5, at: 0.26, ease },
        ],
        ['.env-bridge-canvas', { opacity: 1 }, { duration: 0.54, at: 0.3, ease }],
      ]);
      if (fadeTimerRef.current) {
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
      if (!mountedRef.current) return;

      // Stage 2 — Automatically stop Reel completely & start padharo (00:56 -> 01:25)
      startPadharoSegment();
      onOpened?.();
    } catch {
      if (fadeTimerRef.current) {
        window.clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
      startPadharoSegment();
      if (mountedRef.current) onOpened?.();
    }
  };

  return (
    <div ref={scope} className={`env-screen ${isHi ? 'env-screen--hi' : ''}`}>
      <div className="env-desk-texture" aria-hidden="true" />

      {/* Seamless bridge matching the opening Hero + 30% Gwalior Fort backdrop */}
      <div className="env-bridge-canvas" aria-hidden="true">
        <div className="env-bridge-canvas__border" />
        <img src={ROYAL_ASSETS.gwaliorFort} alt="" className="env-bridge-canvas__fort" decoding="async" />
      </div>

      {/* Subtle header above closed envelope */}
      <div className="env-header">
        <p className="env-header__eyebrow">{envCopy.eyebrow}</p>
        <h1 className="env-header__names">
          {envCopy.bride} &amp; {envCopy.groom}
        </h1>
      </div>

      {/* Shared Coordinate Stage housing separated Layer A (geometry) and Layers B & C (upright) */}
      <div className="env-perspective">
        <div className="env-coordinate-stage">
          {/* ==============================================================
              LAYER A — ENVELOPE & PAPER GEOMETRY (rotates horizontal -> vertical)
              ============================================================== */}
          <div className="env-layer-geometry">
            <div className="env-body-frame" aria-hidden="true">
              <div className="env-body-interior" />
            </div>

            {/* Blank Ivory Stationery Sheet + Antique-Gold Borders (rotates cleanly with paper) */}
            <div className="env-card-paper" aria-hidden="true">
              <div className="env-card-paper__shadow" />
              <div className="env-card-paper__border" />
            </div>

            {/* 4 Attached Physical SVG Flaps */}
            <div className="env-flaps-group" aria-hidden="true">
              {/* LEFT FLAP */}
              <div className="env-flap env-flap--left">
                <div className="env-flap__face env-flap__face--front">
                  <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="env-flap__svg">
                    <defs>
                      <linearGradient id="maroonLeft" x1="0%" y1="0%" x2="100%" y2="50%">
                        <stop offset="0%" stopColor="#6D232E" />
                        <stop offset="100%" stopColor="#561922" />
                      </linearGradient>
                    </defs>
                    <polygon points="0,0 164,100 0,200" fill="url(#maroonLeft)" />
                    <polyline
                      points="8,11 152,100 8,189"
                      fill="none"
                      stroke="#B99A58"
                      strokeOpacity="0.55"
                      strokeWidth="1.2"
                    />
                    <polyline
                      points="0,0 164,100 0,200"
                      fill="none"
                      stroke="#380E14"
                      strokeOpacity="0.5"
                      strokeWidth="1.4"
                    />
                  </svg>
                </div>
                <div className="env-flap__face env-flap__face--backY">
                  <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="env-flap__svg">
                    <polygon points="300,0 136,100 300,200" fill="#F2E4CB" stroke="#B99A58" strokeWidth="1.2" />
                  </svg>
                </div>
              </div>

              {/* RIGHT FLAP */}
              <div className="env-flap env-flap--right">
                <div className="env-flap__face env-flap__face--front">
                  <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="env-flap__svg">
                    <defs>
                      <linearGradient id="maroonRight" x1="100%" y1="0%" x2="0%" y2="50%">
                        <stop offset="0%" stopColor="#6F2530" />
                        <stop offset="100%" stopColor="#541821" />
                      </linearGradient>
                    </defs>
                    <polygon points="300,0 136,100 300,200" fill="url(#maroonRight)" />
                    <polyline
                      points="292,11 148,100 292,189"
                      fill="none"
                      stroke="#B99A58"
                      strokeOpacity="0.55"
                      strokeWidth="1.2"
                    />
                    <polyline
                      points="300,0 136,100 300,200"
                      fill="none"
                      stroke="#380E14"
                      strokeOpacity="0.5"
                      strokeWidth="1.4"
                    />
                  </svg>
                </div>
                <div className="env-flap__face env-flap__face--backY">
                  <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="env-flap__svg">
                    <polygon points="0,0 164,100 0,200" fill="#F2E4CB" stroke="#B99A58" strokeWidth="1.2" />
                  </svg>
                </div>
              </div>

              {/* BOTTOM FLAP */}
              <div className="env-flap env-flap--bottom">
                <div className="env-flap__face env-flap__face--front">
                  <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="env-flap__svg">
                    <defs>
                      <linearGradient id="maroonBottom" x1="50%" y1="100%" x2="50%" y2="40%">
                        <stop offset="0%" stopColor="#5E1D27" />
                        <stop offset="100%" stopColor="#772A35" />
                      </linearGradient>
                    </defs>
                    <polygon points="0,196 132,87 168,87 300,196 300,200 0,200" fill="#20060A" fillOpacity="0.22" />
                    <polygon points="0,200 132,92 168,92 300,200" fill="url(#maroonBottom)" />
                    <polyline
                      points="12,193 136,99 164,99 288,193"
                      fill="none"
                      stroke="#B99A58"
                      strokeOpacity="0.62"
                      strokeWidth="1.2"
                    />
                  </svg>
                </div>
                <div className="env-flap__face env-flap__face--backX">
                  <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="env-flap__svg">
                    <polygon points="0,0 132,108 168,108 300,0" fill="#F2E4CB" stroke="#B99A58" strokeWidth="1.2" />
                  </svg>
                </div>
              </div>

              {/* TOP FLAP */}
              <div className="env-flap env-flap--top">
                <div className="env-flap__face env-flap__face--front">
                  <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="env-flap__svg">
                    <defs>
                      <linearGradient id="maroonTop" x1="50%" y1="0%" x2="50%" y2="65%">
                        <stop offset="0%" stopColor="#832E3A" />
                        <stop offset="100%" stopColor="#66212B" />
                      </linearGradient>
                    </defs>
                    <polygon points="0,0 300,0 150,124" fill="#1E0509" fillOpacity="0.26" />
                    <polygon points="0,0 300,0 150,118" fill="url(#maroonTop)" />
                    <polygon
                      points="13,7 287,7 150,109"
                      fill="none"
                      stroke="#C8A55A"
                      strokeOpacity="0.72"
                      strokeWidth="1.25"
                    />
                    <image
                      href={ROYAL_ASSETS.monogram}
                      x="130"
                      y="22"
                      width="40"
                      height="42"
                      preserveAspectRatio="xMidYMid meet"
                      opacity="0.92"
                    />
                  </svg>
                </div>
                <div className="env-flap__face env-flap__face--backX">
                  <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="env-flap__svg">
                    <polygon points="0,200 300,200 150,82" fill="#EFE0C2" stroke="#B99A58" strokeWidth="1.2" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Central S & N Wax Seal */}
            <div className="env-seal-holder">
              <WaxSeal onClick={handleOpen} disabled={busy} />
            </div>
          </div>

          {/* ==============================================================
              LAYER B (TYPOGRAPHY) & LAYER C (DECORATIVE DETAILS)
              Independent sibling coordinate system — 100% upright (0deg)
              throughout the entire horizontal-to-vertical transformation!
              ============================================================== */}
          <div className="env-upright-overlay" aria-hidden={!busy}>
            {/* Layer C — Upright Decorative Monogram */}
            <div className="env-layer-decor">
              <img
                src={ROYAL_ASSETS.monogram}
                alt="S and N Royal Monogram"
                className="env-decor-crest-img"
                width="640"
                height="663"
              />
            </div>

            {/* Layer B — Upright Invitation Typography */}
            <div className="env-layer-typography">
              <span className="env-card__kicker">{envCopy.kicker}</span>
              <span className="env-card__couple env-card__couple--stacked">
                <span>{envCopy.bride}</span>
                <em>&amp;</em>
                <span>{envCopy.groom}</span>
              </span>
            </div>

            {/* Layer C — Upright Ornamental Gold Line */}
            <div className="env-layer-decor env-layer-decor--rule">
              <span className="env-decor-line" />
              <i className="env-decor-diamond" />
              <span className="env-decor-line" />
            </div>

            {/* Layer B — Upright Location (date stays concealed until Hero scratch-to-reveal) */}
            <div className="env-layer-typography">
              <span className="env-card__place">{envCopy.place}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Single Royal Opening Button — Zero Skip Intro */}
      <div className="env-footer-bar">
        <button type="button" className="env-tap-label" onClick={handleOpen} disabled={busy}>
          {envCopy.cta}
        </button>
      </div>
    </div>
  );
}
