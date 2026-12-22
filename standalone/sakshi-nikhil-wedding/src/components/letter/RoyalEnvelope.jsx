import { useEffect, useRef, useState } from 'react';
import { useAnimate } from 'framer-motion';
import { ROYAL_ASSETS } from '../../data/royalAssets';
import WaxSeal from './WaxSeal';

/**
 * Preserved 4-Flap Physical SVG Envelope with Strictly Separated Layers:
 *
 *  - Layer A (`.env-layer-geometry`): Outer envelope body, 4 hinged SVG flaps, and the
 *    physical ivory card sheet + antique-gold borders. ONLY Layer A rotates -90deg during
 *    the horizontal-to-vertical transformation!
 *  - Layer B (`.env-layer-typography`): Independent upright sibling DOM layer containing
 *    "A Royal Celebration of Love", "Sakshi Jain & Nikhil Jain", "27 January 2027", and
 *    "Gwalior, Madhya Pradesh". Never inherits rotation (`0deg` at every frame!).
 *  - Layer C (`.env-layer-decor`): Upright ornamental hairline, diamond, and S & N monogram.
 *
 *  - Zero "Skip Intro" or bypass shortcut anywhere.
 */
export default function RoyalEnvelope({ onOpened }) {
  const [scope, animate] = useAnimate();
  const [busy, setBusy] = useState(false);
  const startedRef = useRef(false);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const handleOpen = async () => {
    if (startedRef.current) return;
    startedRef.current = true;
    setBusy(true);

    try {
      const isNarrow = window.innerWidth < 520;
      const rotScale = isNarrow ? 0.84 : 0.96;

      // Phase B — Wax seal releases gently; header & tap label fade cleanly
      await animate([
        ['.env-header', { opacity: 0, y: -10 }, { duration: 0.34, ease: 'easeOut' }],
        ['.env-footer-bar', { opacity: 0, y: 10 }, { duration: 0.3, at: '<', ease: 'easeOut' }],
        [
          '.env-seal-holder',
          { opacity: 0, scale: 1.08, y: -8 },
          { duration: 0.42, at: 0.08, ease: [0.22, 1, 0.36, 1] },
        ],
      ]);
      if (!mountedRef.current) return;

      // Reveal blank interior ivory card paper inside pocket before top flap lifts
      await animate('.env-card-paper', { opacity: 1 }, { duration: 0.08 });

      // Phase C — Top flap hinges upward around top fold edge
      await animate(
        '.env-flap--top',
        { rotateX: 174 },
        { duration: 0.72, ease: [0.22, 1, 0.36, 1] }
      );
      if (!mountedRef.current) return;
      const topEl = scope.current?.querySelector('.env-flap--top');
      if (topEl) topEl.style.zIndex = '1';

      // Phase D — Left flap opens, followed slightly by Right flap
      await animate([
        ['.env-flap--left', { rotateY: -168 }, { duration: 0.66, ease: [0.22, 1, 0.36, 1] }],
        ['.env-flap--right', { rotateY: 168 }, { duration: 0.66, at: 0.11, ease: [0.22, 1, 0.36, 1] }],
      ]);
      if (!mountedRef.current) return;
      const leftEl = scope.current?.querySelector('.env-flap--left');
      const rightEl = scope.current?.querySelector('.env-flap--right');
      if (leftEl) leftEl.style.zIndex = '1';
      if (rightEl) rightEl.style.zIndex = '1';

      // Phase E — Bottom flap opens downward as upright typography smoothly reveals on the card
      await animate([
        ['.env-flap--bottom', { rotateX: -170 }, { duration: 0.68, ease: [0.22, 1, 0.36, 1] }],
        ['.env-upright-overlay', { opacity: 1 }, { duration: 0.45, at: 0.22, ease: 'easeOut' }],
      ]);
      if (!mountedRef.current) return;
      const bottomEl = scope.current?.querySelector('.env-flap--bottom');
      if (bottomEl) bottomEl.style.zIndex = '1';

      // Elevate upright text/ornament layers cleanly above all opened flaps right as card emerges
      const uprightEl = scope.current?.querySelector('.env-upright-overlay');
      if (uprightEl) uprightEl.style.zIndex = '9';

      // Stage 3 — Inner ivory card paper + upright typography/decor lift upward in unison
      await animate([
        ['.env-card-paper', { y: -18, scale: 1.05 }, { duration: 0.64, ease: [0.22, 1, 0.36, 1] }],
        ['.env-upright-overlay', { y: -18, scale: 1.03 }, { duration: 0.64, at: '<', ease: [0.22, 1, 0.36, 1] }],
        ['.env-card-paper__shadow', { opacity: 1 }, { duration: 0.5, at: '<' }],
      ]);
      if (!mountedRef.current) return;

      // Stage 4 — Horizontal-to-Vertical Transformation:
      //   ONLY Layer A (`.env-layer-geometry`) rotates -90deg so the physical paper outline,
      //   borders, and flaps turn from horizontal to vertical!
      //   Layer B (`.env-layer-typography`) and Layer C (`.env-layer-decor`) NEVER rotate —
      //   remaining 100% upright, centered, and undistorted at every frame!
      await animate([
        [
          '.env-layer-geometry',
          { rotateZ: -90, scale: rotScale },
          { duration: 0.92, ease: [0.22, 1, 0.36, 1] },
        ],
        ['.env-card-paper', { y: 0, scale: 1.04 }, { duration: 0.72, at: '<', ease: [0.22, 1, 0.36, 1] }],
        [
          '.env-upright-overlay',
          { y: 0, scale: isNarrow ? 0.94 : 1 },
          { duration: 0.82, at: '<', ease: [0.22, 1, 0.36, 1] },
        ],
        ['.env-flaps-group', { opacity: 0.2 }, { duration: 0.65, at: 0.3 }],
      ]);
      if (!mountedRef.current) return;

      // Stage 5 — Expand the vertical paper toward the viewer while Gwalior Fort emerges behind
      //           and upright typography glides smoothly toward the first section position
      await animate([
        ['.env-flaps-group', { opacity: 0 }, { duration: 0.36, ease: 'easeOut' }],
        ['.env-body-frame', { opacity: 0 }, { duration: 0.36, at: '<', ease: 'easeOut' }],
        [
          '.env-layer-geometry',
          { rotateZ: -90, scale: isNarrow ? 2.65 : 3.05 },
          { duration: 0.86, at: 0.04, ease: [0.4, 0, 0.2, 1] },
        ],
        [
          '.env-upright-overlay',
          { y: isNarrow ? -54 : -42, opacity: 0 },
          { duration: 0.58, at: 0.34, ease: [0.22, 1, 0.36, 1] },
        ],
        ['.env-bridge-canvas', { opacity: 1 }, { duration: 0.56, at: 0.34, ease: 'easeInOut' }],
      ]);
      if (!mountedRef.current) return;

      onOpened?.();
    } catch {
      if (mountedRef.current) onOpened?.();
    }
  };

  return (
    <div ref={scope} className="env-screen">
      <div className="env-desk-texture" aria-hidden="true" />

      {/* Seamless bridge matching the opening Hero + 30% Gwalior Fort backdrop */}
      <div className="env-bridge-canvas" aria-hidden="true">
        <div className="env-bridge-canvas__border" />
        <img src={ROYAL_ASSETS.gwaliorFort} alt="" className="env-bridge-canvas__fort" />
      </div>

      {/* Subtle header above closed envelope */}
      <div className="env-header">
        <p className="env-header__eyebrow">A Royal Wedding Invitation</p>
        <h1 className="env-header__names">Sakshi Jain &amp; Nikhil Jain</h1>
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
                      <filter id="bottomFoldShadow" x="-10%" y="-15%" width="120%" height="130%">
                        <feDropShadow dx="0" dy="-3" stdDeviation="3" floodColor="#20060A" floodOpacity="0.42" />
                      </filter>
                    </defs>
                    <polygon
                      points="0,200 132,92 168,92 300,200"
                      fill="url(#maroonBottom)"
                      filter="url(#bottomFoldShadow)"
                    />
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
                      <filter id="topFoldShadow" x="-10%" y="-10%" width="120%" height="130%">
                        <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodColor="#1E0509" floodOpacity="0.48" />
                      </filter>
                    </defs>
                    <polygon
                      points="0,0 300,0 150,118"
                      fill="url(#maroonTop)"
                      filter="url(#topFoldShadow)"
                    />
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
              <span className="env-card__kicker">A Royal Celebration of Love</span>
              <span className="env-card__couple env-card__couple--stacked">
                <span>Sakshi Jain</span>
                <em>&amp;</em>
                <span>Nikhil Jain</span>
              </span>
            </div>

            {/* Layer C — Upright Ornamental Gold Line */}
            <div className="env-layer-decor env-layer-decor--rule">
              <span className="env-decor-line" />
              <i className="env-decor-diamond" />
              <span className="env-decor-line" />
            </div>

            {/* Layer B — Upright Date & Location */}
            <div className="env-layer-typography">
              <span className="env-card__meta">27 January 2027</span>
              <span className="env-card__place">Gwalior, Madhya Pradesh</span>
            </div>
          </div>
        </div>
      </div>

      {/* Single Royal Opening Button — Zero Skip Intro */}
      <div className="env-footer-bar">
        <button type="button" className="env-tap-label" onClick={handleOpen} disabled={busy}>
          Tap the Royal Seal to Open
        </button>
      </div>
    </div>
  );
}
