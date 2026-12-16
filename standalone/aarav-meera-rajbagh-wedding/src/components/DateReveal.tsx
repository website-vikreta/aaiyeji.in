import { useCallback, useEffect, useRef, useState } from 'react';
import { wedding } from '../config/wedding';
import type { AppFx } from '../App';
import { sparkleSound } from '../hooks/useAmbientAudio';

export default function DateReveal({ fx }: { fx: AppFx }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const drawing = useRef(false);
  const clearedRef = useRef(false);
  const [cleared, setCleared] = useState(false);
  const [hintGone, setHintGone] = useState(false);

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const rect = wrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(rect.width * dpr);
    canvas.height = Math.floor(rect.height * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    const w = rect.width;
    const h = rect.height;

    // gold foil base
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#D8B96A');
    g.addColorStop(0.2, '#F2DEA0');
    g.addColorStop(0.4, '#B8892E');
    g.addColorStop(0.6, '#EBD27A');
    g.addColorStop(0.8, '#A86E22');
    g.addColorStop(1, '#DCC068');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    // subtle texture lines
    ctx.globalAlpha = 0.12;
    for (let i = -h; i < w; i += 10) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + h, h);
      ctx.strokeStyle = i % 20 === 0 ? '#FFF4C0' : '#6A4A10';
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // border / pattern
    ctx.strokeStyle = 'rgba(90, 40, 10, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(14, 14, w - 28, h - 28);
    ctx.strokeStyle = 'rgba(255, 246, 210, 0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(20, 20, w - 40, h - 40);

    // ornamental center motif
    ctx.save();
    ctx.translate(w / 2, h / 2);
    ctx.strokeStyle = 'rgba(92, 45, 12, 0.35)';
    ctx.lineWidth = 1.5;
    for (let r = 40; r <= 90; r += 18) {
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
    }
    for (let a = 0; a < 8; a++) {
      const ang = (a * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(Math.cos(ang) * 30, Math.sin(ang) * 30);
      ctx.lineTo(Math.cos(ang) * 95, Math.sin(ang) * 95);
      ctx.stroke();
    }
    ctx.restore();

    // text
    ctx.fillStyle = 'rgba(72, 34, 8, 0.82)';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${Math.max(20, w * 0.055)}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillText('A GOLDEN DATE AWAITS', w / 2, h / 2 - 18);
    ctx.font = `600 ${Math.max(14, w * 0.032)}px "Cormorant Garamond", Georgia, serif`;
    ctx.fillStyle = 'rgba(72, 34, 8, 0.62)';
    ctx.fillText('Gently scratch the foil to reveal', w / 2, h / 2 + 18);
  }, []);

  useEffect(() => {
    const raf = requestAnimationFrame(() => paintFoil());
    const onResize = () => { if (!clearedRef.current) paintFoil(); };
    window.addEventListener('resize', onResize);
    let ro: ResizeObserver | null = null;
    if (wrapRef.current && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => { if (!clearedRef.current) paintFoil(); });
      ro.observe(wrapRef.current);
    }
    // Repaint once webfonts settle, so the foil covers the card correctly.
    if (document.fonts?.ready) document.fonts.ready.then(() => { if (!clearedRef.current) paintFoil(); });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      ro?.disconnect();
    };
  }, [paintFoil]);

  const clearFoil = useCallback(() => {
    if (clearedRef.current) return;
    clearedRef.current = true;
    setCleared(true);
    setHintGone(true);
    sparkleSound();
    try { navigator.vibrate?.([10, 30, 20]); } catch {}
    // celebration burst from center
    const wrap = wrapRef.current;
    if (wrap) {
      const r = wrap.getBoundingClientRect();
      fx.burst(r.left + r.width / 2, r.top + r.height / 2, 'gold');
      fx.burst(r.left + r.width * 0.3, r.top + r.height * 0.4, 'petal');
      fx.burst(r.left + r.width * 0.7, r.top + r.height * 0.4, 'petal');
    }
  }, [fx]);

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || clearedRef.current) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(x, y, 26, 0, Math.PI * 2);
    ctx.fill();
    // also a soft edge
    const g = ctx.createRadialGradient(x, y, 8, x, y, 34);
    g.addColorStop(0, 'rgba(0,0,0,1)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 34, 0, Math.PI * 2);
    ctx.fill();
  };

  const measureCleared = () => {
    const canvas = canvasRef.current;
    if (!canvas || clearedRef.current) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    // sample pixels sparsely for performance
    const w = canvas.width;
    const h = canvas.height;
    const step = 16;
    const data = ctx.getImageData(0, 0, w, h).data;
    let total = 0;
    let transparent = 0;
    for (let y = 0; y < h; y += step) {
      for (let x = 0; x < w; x += step) {
        total++;
        const i = (y * w + x) * 4 + 3;
        if (data[i] < 40) transparent++;
      }
    }
    if (transparent / total > 0.18) clearFoil();
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (clearedRef.current) return;
    drawing.current = true;
    setHintGone(true);
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!drawing.current || clearedRef.current) return;
    scratchAt(e.clientX, e.clientY);
  };
  const onPointerUp = () => {
    if (!drawing.current) return;
    drawing.current = false;
    measureCleared();
  };

  return (
    <section className="section date-scene" id="scene-date" aria-label="Date reveal">
      <div className="container date-layout">
        <span className="kicker">{wedding.copy.dateKicker}</span>
        <h2 className="section-title">Save <span className="script">the</span> Date</h2>
        <div className="ornament" aria-hidden="true" style={{ maxWidth: 420, margin: '18px auto 10px' }}>
          <img src={wedding.images.lotusDivider} alt="" />
        </div>
        <p className="section-lead" style={{ margin: '0 auto', color: '#F2E4CA' }}>
          A little gold hides a big day. Scratch the foil to reveal when we say our vows.
        </p>

        <div className="scratch-wrap">
          <div
            className="scratch-card"
            ref={wrapRef}
            aria-label="Scratch card revealing wedding date"
          >
            <div className="scratch-reveal">
              <div className="save">Save the Date</div>
              <div className="date-big" aria-label={`${wedding.dateReveal.day1} and ${wedding.dateReveal.day2} ${wedding.dateReveal.month} ${wedding.dateReveal.year}`}>
                <span>{wedding.dateReveal.day1} <span style={{ fontSize: '0.45em', color: '#A06A1A', verticalAlign: 'middle' }}>&</span> {wedding.dateReveal.day2}</span>
                <span className="month">{wedding.dateReveal.month}</span>
              </div>
              <div className="year">{wedding.dateReveal.year}</div>
              <div className="venue-line">{wedding.venue.full}</div>
            </div>
            <canvas
              ref={canvasRef}
              className={`scratch-canvas ${cleared ? 'cleared' : ''}`}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerLeave={onPointerUp}
              onPointerCancel={onPointerUp}
            />
            <div className={`scratch-hint ${hintGone || cleared ? 'gone' : ''}`} aria-hidden="true">
              ✦ {wedding.copy.scratchTitle} ✦
            </div>
          </div>
        </div>

        <div className="date-actions">
          <button className="btn btn-primary" onClick={clearFoil}>
            {wedding.copy.scratchFallback}
          </button>
          <a className="btn btn-outline" href="#scene-events">
            See the celebrations
          </a>
        </div>
      </div>
    </section>
  );
}
