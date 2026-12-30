import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

/**
 * Multi-depth ambient marigold, rose, blush-pink floral & antique-gold petals
 * framing the antique gold-leaf inscription plaque (pointer-events: none).
 */
const AMBIENT_PETALS = [
  // Far depth layer (softer, delicate scale)
  { id: 1, x: '-11%', y: '10%', size: 10, rot: -18, dur: 8.6, delay: 0.1, kind: 'pink', dx: -12, dy: -16, layer: 'far' },
  { id: 2, x: '109%', y: '14%', size: 11, rot: 26, dur: 9.0, delay: 0.7, kind: 'marigold', dx: 14, dy: -18, layer: 'far' },
  { id: 3, x: '2%', y: '-28%', size: 9, rot: 42, dur: 7.8, delay: 1.1, kind: 'rose', dx: -10, dy: -14, layer: 'far' },
  { id: 4, x: '96%', y: '-24%', size: 9, rot: -38, dur: 8.2, delay: 0.5, kind: 'pink', dx: 10, dy: -15, layer: 'far' },
  { id: 5, x: '-10%', y: '88%', size: 11, rot: 62, dur: 9.2, delay: 1.4, kind: 'rose', dx: -12, dy: 14, layer: 'far' },
  { id: 6, x: '108%', y: '86%', size: 10, rot: -52, dur: 8.4, delay: 0.9, kind: 'pink', dx: 12, dy: 16, layer: 'far' },
  // Mid/near depth layer (crisper, richer festive contrast)
  { id: 7, x: '-6%', y: '24%', size: 14, rot: -24, dur: 7.2, delay: 0.2, kind: 'rose', dx: -15, dy: -22, layer: 'near' },
  { id: 8, x: '104%', y: '26%', size: 13, rot: 38, dur: 7.9, delay: 0.6, kind: 'marigold', dx: 16, dy: -20, layer: 'near' },
  { id: 9, x: '10%', y: '-18%', size: 10, rot: 14, dur: 6.6, delay: 1.0, kind: 'gold', dx: -10, dy: -16, layer: 'near' },
  { id: 10, x: '88%', y: '-16%', size: 12, rot: -32, dur: 7.6, delay: 0.4, kind: 'rose', dx: 12, dy: -18, layer: 'near' },
  { id: 11, x: '-5%', y: '68%', size: 13, rot: 54, dur: 8.1, delay: 1.2, kind: 'marigold', dx: -16, dy: 16, layer: 'near' },
  { id: 12, x: '103%', y: '66%', size: 14, rot: -48, dur: 7.1, delay: 0.8, kind: 'rose', dx: 15, dy: 18, layer: 'near' },
  { id: 13, x: '24%', y: '112%', size: 10, rot: 22, dur: 6.4, delay: 1.4, kind: 'gold', dx: -10, dy: 14, layer: 'near' },
  { id: 14, x: '76%', y: '112%', size: 11, rot: -18, dur: 7.4, delay: 0.5, kind: 'marigold', dx: 10, dy: 15, layer: 'near' },
  { id: 15, x: '46%', y: '-22%', size: 8, rot: 12, dur: 6.9, delay: 0.3, kind: 'gold', dx: 8, dy: -12, layer: 'near' },
  { id: 16, x: '52%', y: '115%', size: 11, rot: -28, dur: 7.7, delay: 1.1, kind: 'pink', dx: -9, dy: 13, layer: 'near' },
  { id: 17, x: '-3%', y: '46%', size: 11, rot: 18, dur: 7.5, delay: 0.45, kind: 'pink', dx: -14, dy: -6, layer: 'near' },
  { id: 18, x: '101%', y: '48%', size: 9, rot: -16, dur: 6.8, delay: 0.85, kind: 'gold', dx: 12, dy: 8, layer: 'near' },
];

/** Delicate petals drifting slowly across the gold-leaf foil surface (never blocks pointer events) */
const SURFACE_DRIFT_PETALS = [
  { id: 's1', top: '18%', size: 10, rot: 28, dur: 11.5, delay: 0.4, kind: 'pink' },
  { id: 's2', top: '64%', size: 9, rot: -34, dur: 13.0, delay: 2.2, kind: 'marigold' },
  { id: 's3', top: '38%', size: 7, rot: 14, dur: 10.2, delay: 4.5, kind: 'gold' },
];

/** Graceful celebratory burst when the inscription is revealed */
const BURST_PETALS = Array.from({ length: 26 }, (_, idx) => {
  const angle = (idx / 26) * Math.PI * 2;
  const dist = 62 + (idx % 4) * 26;
  const kinds = ['marigold', 'rose', 'pink', 'gold'];
  return {
    id: idx,
    tx: Math.cos(angle) * dist * 1.5,
    ty: Math.sin(angle) * dist * 0.96,
    rot: (idx % 2 === 0 ? 1 : -1) * (110 + (idx % 5) * 32),
    size: idx % 4 === 3 ? 8 : 11 + (idx % 2) * 2,
    kind: kinds[idx % 4],
    delay: (idx % 5) * 0.035,
  };
});

function PetalShape({ kind, size }) {
  if (kind === 'gold') {
    return (
      <svg width={size} height={size} viewBox="0 0 14 14" aria-hidden="true">
        <path
          d="M7 1 L9.2 5.2 L13 7 L9.2 8.8 L7 13 L4.8 8.8 L1 7 L4.8 5.2 Z"
          fill="#E5C169"
          fillOpacity="0.92"
        />
      </svg>
    );
  }
  const palette = {
    marigold: { color: '#E49B2A', hi: '#F8CF67' },
    rose: { color: '#C96A72', hi: '#EBAAB0' },
    pink: { color: '#E59BA8', hi: '#FAD2DA' },
  };
  const { color, hi } = palette[kind] || palette.rose;
  return (
    <svg width={size} height={size * 1.25} viewBox="0 0 16 20" aria-hidden="true">
      <path
        d="M8 1 C13 4, 15 11, 11 16.5 C9.6 18.4, 6.4 18.4, 5 16.5 C1 11, 3 4, 8 1 Z"
        fill={color}
        fillOpacity="0.9"
      />
      <path
        d="M8 3.5 C10.4 6, 10.8 11, 8.6 14.5 C7.8 11, 7.6 6.8, 8 3.5 Z"
        fill={hi}
        fillOpacity="0.58"
      />
    </svg>
  );
}

/**
 * Draws the antique hammered gold-leaf inscription foil onto the high-DPI canvas.
 */
function paintGoldFoil(ctx, width, height) {
  ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, width, height);

  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, '#8D651A');
  grad.addColorStop(0.24, '#CFA241');
  grad.addColorStop(0.48, '#F5DC93');
  grad.addColorStop(0.72, '#BF8E30');
  grad.addColorStop(1, '#7D5714');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  const sheen = ctx.createRadialGradient(
    width * 0.34,
    height * 0.25,
    4,
    width * 0.5,
    height * 0.5,
    width * 0.72
  );
  sheen.addColorStop(0, 'rgba(255, 249, 224, 0.38)');
  sheen.addColorStop(0.55, 'rgba(255, 232, 168, 0.08)');
  sheen.addColorStop(1, 'rgba(68, 38, 8, 0.22)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, width, height);

  const specks = Math.min(480, Math.floor((width * height) / 70));
  for (let i = 0; i < specks; i++) {
    const sx = (i * 73.13 + (i % 17) * 19.7) % width;
    const sy = (i * 41.91 + (i % 13) * 29.3) % height;
    const r = i % 3 === 0 ? 1.1 : 0.65;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 248, 220, 0.28)' : 'rgba(92, 58, 12, 0.22)';
    ctx.beginPath();
    ctx.arc(sx, sy, r, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = 'rgba(255, 244, 206, 0.48)';
  ctx.lineWidth = 1;
  ctx.strokeRect(7, 7, width - 14, height - 14);
  ctx.strokeStyle = 'rgba(84, 52, 10, 0.28)';
  ctx.strokeRect(10.5, 10.5, width - 21, height - 21);

  const cx = width / 2;
  const cy = height / 2;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = 'rgba(88, 56, 12, 0.30)';
  ctx.lineWidth = 1.15;

  ctx.beginPath();
  ctx.moveTo(-width * 0.34, 0);
  ctx.lineTo(-26, 0);
  ctx.moveTo(26, 0);
  ctx.lineTo(width * 0.34, 0);
  ctx.stroke();

  for (let p = 0; p < 8; p++) {
    ctx.save();
    ctx.rotate((p * Math.PI) / 4);
    ctx.beginPath();
    ctx.moveTo(0, -5);
    ctx.quadraticCurveTo(6, -12, 0, -21);
    ctx.quadraticCurveTo(-6, -12, 0, -5);
    ctx.strokeStyle = p % 2 === 0 ? 'rgba(255, 246, 210, 0.56)' : 'rgba(88, 56, 12, 0.26)';
    ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = 'rgba(255, 246, 214, 0.72)';
  ctx.beginPath();
  ctx.arc(0, 0, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/**
 * Antique Royal Gold-Leaf Scratch-to-Reveal Wedding Date Plaque
 * Preserves the exact canvas interaction, DPR scaling, reveal threshold (36%),
 * scroll safety (`touch-action: none` on canvas only), and reduced-motion support,
 * enhanced with multi-depth drifting petals and an animated "Reveal the Auspicious Date" cue.
 */
const GRID_COLS = 24;
const GRID_ROWS = 8;
const GRID_TOTAL = GRID_COLS * GRID_ROWS;

function WeddingDateReveal({ dateText, language = 'hi' }) {
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef(null);
  const canvasRef = useRef(null);
  const ctxRef = useRef(null);
  const gridRef = useRef(new Uint8Array(GRID_TOTAL));
  const clearedCountRef = useRef(0);
  const drawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const pendingPointsRef = useRef([]);
  const drawRafRef = useRef(0);
  const sizeRef = useRef({ w: 0, h: 0 });
  const rectRef = useRef(null);
  const rafRef = useRef(0);

  const wellRef = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const [foilReady, setFoilReady] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [scratching, setScratching] = useState(false);
  const [inView, setInView] = useState(true);
  const [burstKey, setBurstKey] = useState(0);

  const isHi = language === 'hi';
  const instructionText = isHi ? 'शुभ तिथि प्रकट करें' : 'Reveal the Auspicious Date';
  const subInstructionText = isHi
    ? 'तिथि देखने के लिए नीचे स्वर्ण कार्ड को खुरचें या टैप करें'
    : 'Tap or scratch the gold card below';

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    if (sizeRef.current.w === w && sizeRef.current.h === h) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    sizeRef.current = { w, h };
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    gridRef.current = new Uint8Array(GRID_TOTAL);
    clearedCountRef.current = 0;

    const ctx = ctxRef.current || canvas.getContext('2d');
    if (!ctx) return;
    ctxRef.current = ctx;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paintGoldFoil(ctx, w, h);
    setFoilReady(true);
  }, [revealed]);

  useEffect(() => {
    setupCanvas();
    const well = wellRef.current;
    let ro = null;
    if (well && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(setupCanvas);
      });
      ro.observe(well);
    }
    const handleResize = () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(setupCanvas);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(rafRef.current);
      cancelAnimationFrame(drawRafRef.current);
    };
  }, [setupCanvas]);

  const markGridCleared = useCallback((px, py, radius, w, h) => {
    const grid = gridRef.current;
    const cMin = Math.max(0, Math.floor(((px - radius * 0.72) / w) * GRID_COLS));
    const cMax = Math.min(GRID_COLS - 1, Math.floor(((px + radius * 0.72) / w) * GRID_COLS));
    const rMin = Math.max(0, Math.floor(((py - radius * 0.72) / h) * GRID_ROWS));
    const rMax = Math.min(GRID_ROWS - 1, Math.floor(((py + radius * 0.72) / h) * GRID_ROWS));
    for (let r = rMin; r <= rMax; r++) {
      for (let c = cMin; c <= cMax; c++) {
        const idx = r * GRID_COLS + c;
        if (!grid[idx]) {
          grid[idx] = 1;
          clearedCountRef.current += 1;
        }
      }
    }
  }, []);

  const triggerRevealIfReady = useCallback(() => {
    if (revealed) return;
    if (clearedCountRef.current / GRID_TOTAL >= 0.36) {
      setRevealed(true);
      setScratching(false);
      drawingRef.current = false;
      lastPointRef.current = null;
      pendingPointsRef.current.length = 0;
      setBurstKey((k) => k + 1);
    }
  }, [revealed]);

  const flushErases = useCallback(() => {
    drawRafRef.current = 0;
    const ctx = ctxRef.current;
    const pts = pendingPointsRef.current;
    const { w, h } = sizeRef.current;
    if (!ctx || !pts.length || !w || !h || revealed) {
      pts.length = 0;
      return;
    }

    const radius = w < 320 ? 25 : 30;
    ctx.globalCompositeOperation = 'destination-out';

    const drawStamp = (px, py) => {
      const brush = ctx.createRadialGradient(px, py, radius * 0.25, px, py, radius);
      brush.addColorStop(0, 'rgba(0, 0, 0, 1)');
      brush.addColorStop(0.72, 'rgba(0, 0, 0, 0.92)');
      brush.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = brush;
      ctx.beginPath();
      ctx.arc(px, py, radius, 0, Math.PI * 2);
      ctx.fill();
      markGridCleared(px, py, radius, w, h);
    };

    for (let p = 0; p < pts.length; p++) {
      const { x, y } = pts[p];
      const prev = lastPointRef.current;
      if (prev) {
        const dx = x - prev.x;
        const dy = y - prev.y;
        const dist = Math.hypot(dx, dy);
        const steps = Math.max(1, Math.ceil(dist / 10));
        for (let i = 1; i <= steps; i++) {
          drawStamp(prev.x + (dx * i) / steps, prev.y + (dy * i) / steps);
        }
      } else {
        drawStamp(x, y);
      }
      lastPointRef.current = { x, y };
    }
    pts.length = 0;
    triggerRevealIfReady();
  }, [markGridCleared, revealed, triggerRevealIfReady]);

  const queueErase = useCallback((clientX, clientY) => {
    const rect = rectRef.current;
    if (!rect || revealed) return;
    pendingPointsRef.current.push({ x: clientX - rect.left, y: clientY - rect.top });
    if (!drawRafRef.current) {
      drawRafRef.current = requestAnimationFrame(flushErases);
    }
  }, [flushErases, revealed]);

  const handlePointerDown = (e) => {
    if (revealed) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    rectRef.current = canvas.getBoundingClientRect();
    drawingRef.current = true;
    setScratching(true);
    setHasStarted(true);
    lastPointRef.current = null;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Safe fallback
    }
    queueErase(e.clientX, e.clientY);
  };

  const handlePointerMove = (e) => {
    if (!drawingRef.current || revealed) return;
    queueErase(e.clientX, e.clientY);
  };

  const handlePointerEnd = (e) => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    setScratching(false);
    lastPointRef.current = null;
    rectRef.current = null;
    try {
      if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Safe no-op
    }
    if (drawRafRef.current) {
      cancelAnimationFrame(drawRafRef.current);
      flushErases();
    } else {
      triggerRevealIfReady();
    }
  };

  const petalAnimate = useMemo(() => inView && !prefersReducedMotion, [inView, prefersReducedMotion]);
  const showInstruction = !revealed && !hasStarted;

  return (
    <div
      ref={wrapperRef}
      className={`wdr-wrap ${foilReady ? 'is-foil-ready' : ''} ${revealed ? 'is-revealed' : ''} ${
        scratching ? 'is-scratching' : ''
      }`}
    >
      {/* Prominent dark ceremonial cue — unmistakable call to tap/scratch the plaque below */}
      <div
        className={`wdr-instruction-group ${showInstruction ? 'is-visible' : 'is-hidden'}`}
        aria-hidden={!showInstruction}
      >
        <p className={`wdr-instruction ${isHi ? 'wdr-instruction--hi' : ''}`}>
          <span className="wdr-instruction__tick" aria-hidden="true" />
          <span className="wdr-instruction__text">{instructionText}</span>
          <span className="wdr-instruction__tick" aria-hidden="true" />
        </p>
        <p className={`wdr-sub-instruction ${isHi ? 'wdr-sub-instruction--hi' : ''}`}>
          <span>{subInstructionText}</span>
          <ChevronDown size={18} strokeWidth={2.3} className="wdr-sub-instruction__arrow" aria-hidden="true" />
        </p>
      </div>

      {/* Plaque stage containing ambient depth petals, burst, and concealed gold inscription */}
      <div className="wdr-stage">
        <div className="wdr-petals" aria-hidden="true">
          {AMBIENT_PETALS.map((p) => (
            <motion.span
              key={p.id}
              className={`wdr-petal wdr-petal--${p.layer}`}
              style={{ left: p.x, top: p.y }}
              animate={
                petalAnimate
                  ? {
                      x: [0, p.dx * 0.65, 0],
                      y: [0, p.dy * 0.56, 0],
                      rotate: [p.rot, p.rot + 20, p.rot],
                      opacity: p.layer === 'far' ? [0.42, 0.72, 0.42] : [0.74, 0.98, 0.74],
                    }
                  : { opacity: p.layer === 'far' ? 0.35 : 0.6 }
              }
              transition={{
                duration: p.dur,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <PetalShape kind={p.kind} size={p.size} />
            </motion.span>
          ))}

          {burstKey > 0 && !prefersReducedMotion && (
            <div key={burstKey} className="wdr-burst">
              {BURST_PETALS.map((b) => (
                <motion.span
                  key={b.id}
                  className="wdr-burst__petal"
                  initial={{ x: 0, y: 0, scale: 0.45, opacity: 0, rotate: 0 }}
                  animate={{
                    x: b.tx,
                    y: b.ty,
                    scale: [0.6, 1.12, 0.8],
                    opacity: [0, 1, 0],
                    rotate: b.rot,
                  }}
                  transition={{ duration: 1.65, delay: b.delay, ease: [0.22, 1, 0.36, 1] }}
                >
                  <PetalShape kind={b.kind} size={b.size} />
                </motion.span>
              ))}
            </div>
          )}
        </div>

        <div
          className="wdr-plaque"
          role="region"
          aria-label={isHi ? `विवाह तिथि: ${dateText}` : `Wedding date: ${dateText}`}
        >
          <span className="wdr-plaque__outer-rim" aria-hidden="true" />
          <span className="wdr-plaque__finial wdr-plaque__finial--top" aria-hidden="true" />
          <span className="wdr-plaque__finial wdr-plaque__finial--bottom" aria-hidden="true" />

          <div ref={wellRef} className="wdr-plaque__well">
            <div className="wdr-inscription" aria-hidden={!revealed}>
              <span className="wdr-inscription__halo" aria-hidden="true" />
              <span className="wdr-inscription__rule" aria-hidden="true" />
              <motion.p
                className={`wdr-inscription__date ${isHi ? 'wdr-inscription__date--hi' : ''}`}
                animate={
                  revealed && !prefersReducedMotion
                    ? { scale: [1, 1.045, 1], opacity: 1 }
                    : { scale: 1, opacity: 1 }
                }
                transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
              >
                {dateText}
              </motion.p>
              <span className="wdr-inscription__rule" aria-hidden="true" />
            </div>

            {!foilReady && !revealed && <span className="wdr-foil-fallback" aria-hidden="true" />}

            <canvas
              ref={canvasRef}
              className="wdr-canvas"
              aria-hidden={revealed}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
            />

            {/* Delicate petals drifting across the foil surface (non-interactive) */}
            {!revealed && petalAnimate && (
              <div className="wdr-surface-drift" aria-hidden="true">
                {SURFACE_DRIFT_PETALS.map((sp) => (
                  <motion.span
                    key={sp.id}
                    className="wdr-surface-drift__petal"
                    style={{ top: sp.top }}
                    initial={{ x: '-16%', opacity: 0, rotate: sp.rot }}
                    animate={{
                      x: ['-16%', '114%'],
                      y: [0, 6, -5, 4],
                      opacity: [0, 0.62, 0.54, 0],
                      rotate: [sp.rot, sp.rot + 42],
                    }}
                    transition={{
                      duration: sp.dur,
                      delay: sp.delay,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  >
                    <PetalShape kind={sp.kind} size={sp.size} />
                  </motion.span>
                ))}
              </div>
            )}

            {!revealed && !prefersReducedMotion && (
              <span className="wdr-foil-sheen" aria-hidden="true" />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default memo(WeddingDateReveal);
