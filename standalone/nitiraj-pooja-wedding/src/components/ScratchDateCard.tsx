import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Language } from '../data/content';
import styles from './ScratchDateCard.module.css';

interface ScratchDateCardProps {
  dates: string;
  lang: Language;
}

/**
 * Interactive Metallic Foil Scratch Card revealing "20 & 21 February 2027".
 * Supports smooth mouse drag & mobile touch gestures via HTML5 Canvas
 * `destination-out` erasing, auto-completes once ~34% is scratched,
 * and includes a subtle accessible button fallback.
 */
export const ScratchDateCard: React.FC<ScratchDateCardProps> = ({ dates, lang }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const strokeCountRef = useRef(0);
  const [revealed, setRevealed] = useState(false);

  const scratchHint =
    lang === 'en' ? 'Scratch to reveal the wedding dates' : 'शुभविवाह तारीख पाहण्यासाठी स्क्रॅच करा';
  const revealBtnLabel = lang === 'en' ? 'Tap to reveal' : 'किंवा टॅप करून पहा';
  const revealedTag = lang === 'en' ? 'Save the Dates' : 'शुभविवाह दिनांक';

  // Paint the metallic antique-gold & royal-blue foil coat onto the canvas
  const initFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(260, Math.round(rect.width));
    const h = Math.max(66, Math.round(rect.height));

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Metallic royal-blue & antique-gold stationery foil gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#174a85');
    grad.addColorStop(0.32, '#235c9c');
    grad.addColorStop(0.54, '#b68d40');
    grad.addColorStop(0.76, '#235c9c');
    grad.addColorStop(1, '#102c50');
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle fine foil speckles
    for (let i = 0; i < 65; i++) {
      const sx = ((i * 73) % 100) * 0.01 * w;
      const sy = ((i * 41) % 100) * 0.01 * h;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 248, 224, 0.22)' : 'rgba(217, 190, 131, 0.2)';
      ctx.beginPath();
      ctx.arc(sx, sy, (i % 3) * 0.6 + 0.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Foil prompt text
    ctx.fillStyle = '#faf9f5';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font =
      lang === 'en'
        ? '600 13px "Cormorant Garamond", Georgia, serif'
        : '600 14px "Noto Serif Devanagari", Georgia, serif';
    ctx.fillText(scratchHint, w / 2, h / 2);
  }, [lang, scratchHint]);

  useEffect(() => {
    if (revealed) return;
    initFoil();

    const canvas = canvasRef.current;
    if (!canvas || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      if (!revealed) initFoil();
    });
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [initFoil, revealed]);

  const checkProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    const totalSampled = Math.floor(data.length / (4 * 16));
    for (let i = 3; i < data.length; i += 4 * 16) {
      if (data[i] < 40) cleared++;
    }
    if (totalSampled > 0 && cleared / totalSampled >= 0.32) {
      setRevealed(true);
    }
  }, []);

  const scratchAt = useCallback(
    (clientX: number, clientY: number) => {
      if (revealed) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();

      strokeCountRef.current += 1;
      if (strokeCountRef.current % 6 === 0) {
        checkProgress();
      }
    },
    [checkProgress, revealed]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    isDrawingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    checkProgress();
  };

  return (
    <div className={styles.wrap}>
      <div className={`${styles.card} ${revealed ? styles.cardRevealed : ''}`}>
        {/* Revealed Date Layer Underneath */}
        <div className={styles.dateUnderlay} aria-live="polite">
          <span className={styles.saveTag}>
            <Sparkles size={13} strokeWidth={2} aria-hidden="true" />
            <span>{revealedTag}</span>
          </span>
          <p className={styles.datesText}>{dates}</p>
        </div>

        {/* Interactive Scratchable Metallic Foil Canvas */}
        <canvas
          ref={canvasRef}
          className={`${styles.foilCanvas} ${revealed ? styles.foilCleared : ''}`}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          aria-label={scratchHint}
        />

        {!revealed && <span className={styles.foilSheen} aria-hidden="true" />}
      </div>

      {!revealed && (
        <button
          type="button"
          className={styles.tapFallback}
          onClick={() => setRevealed(true)}
        >
          {revealBtnLabel}
        </button>
      )}
    </div>
  );
};
