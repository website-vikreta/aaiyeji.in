import { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { WEDDING_DATA, type Language } from '../data/weddingData';
import { EASE_SILK, editorialReveal } from '../lib/motion';

interface ScratchDateCardProps {
  lang: Language;
}

const CARD_W = 290;
const CARD_H = 122;
const BRUSH_RADIUS = 22;
const REVEAL_THRESHOLD = 0.38;

/**
 * Custom antique-gold ornamental oval cartouche inspired by royal Indian
 * wedding stationery & jewellery, crowned with a blooming lotus accent.
 */
export function ScratchDateCard({ lang }: ScratchDateCardProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const checkCounterRef = useRef(0);
  const [revealed, setRevealed] = useState(false);
  const prefersReduced = useReducedMotion() ?? false;

  const paintFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = CARD_W * dpr;
    canvas.height = CARD_H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.globalCompositeOperation = 'source-over';

    // Soft brushed champagne-gold foil inside the oval cartouche
    const grad = ctx.createLinearGradient(0, 0, CARD_W, CARD_H);
    grad.addColorStop(0, '#C4A56B');
    grad.addColorStop(0.5, '#E2C994');
    grad.addColorStop(1, '#B39256');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, CARD_W, CARD_H);

    ctx.fillStyle = 'rgba(20, 58, 107, 0.85)';
    ctx.font =
      lang === 'mr'
        ? '500 12.5px "DM Sans", sans-serif'
        : '500 11px "DM Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const label =
      lang === 'mr'
        ? WEDDING_DATA.scratchCard.foilLabel.mr
        : WEDDING_DATA.scratchCard.foilLabel.en.toUpperCase();
    ctx.fillText(label, CARD_W / 2, CARD_H / 2);
  }, [lang]);

  useEffect(() => {
    if (!revealed) {
      paintFoil();
    }
  }, [paintFoil, revealed]);

  const checkClearPercentage = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return;

    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let transparent = 0;
    const stride = 16;
    const totalSampled = Math.floor(data.length / stride);

    for (let i = 3; i < data.length; i += stride) {
      if (data[i] < 128) transparent++;
    }

    if (totalSampled > 0 && transparent / totalSampled >= REVEAL_THRESHOLD) {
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
      const x = ((clientX - rect.left) / rect.width) * CARD_W;
      const y = ((clientY - rect.top) / rect.height) * CARD_H;

      ctx.globalCompositeOperation = 'destination-out';
      const brush = ctx.createRadialGradient(x, y, 2, x, y, BRUSH_RADIUS);
      brush.addColorStop(0, 'rgba(0,0,0,1)');
      brush.addColorStop(0.75, 'rgba(0,0,0,0.92)');
      brush.addColorStop(1, 'rgba(0,0,0,0)');

      ctx.fillStyle = brush;
      ctx.beginPath();
      ctx.arc(x, y, BRUSH_RADIUS, 0, Math.PI * 2);
      ctx.fill();

      checkCounterRef.current += 1;
      if (checkCounterRef.current % 6 === 0) {
        checkClearPercentage();
      }
    },
    [revealed, checkClearPercentage]
  );

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (revealed) return;
    isDrawingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    scratchAt(e.clientX, e.clientY);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || revealed) return;
    scratchAt(e.clientX, e.clientY);
  };

  const onPointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    if (!revealed) {
      checkClearPercentage();
    }
  };

  return (
    <section className="relative px-5 pt-6 pb-8 text-center">
      <motion.div
        {...editorialReveal(0, prefersReduced)}
        className="mx-auto flex max-w-[350px] flex-col items-center"
      >
        <p className="text-[10.5px] font-medium tracking-[0.28em] text-[#B99A62] uppercase">
          {WEDDING_DATA.scratchCard.eyebrow[lang]}
        </p>

        {/* Ornamental Oval Cartouche Crowned with Blooming Lotus */}
        <div className="relative mt-4 flex w-full flex-col items-center">
          {/* Tiny Blooming Lotus Crown at Top Center */}
          <img
            src={WEDDING_DATA.illustrations.bloomingLotus}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            className="relative z-20 -mb-3.5 h-8 w-12 object-contain"
          />

          {/* Cartouche Container */}
          <div className="relative flex h-[138px] w-full max-w-[332px] items-center justify-center">
            {/* Custom Antique-Gold Double Oval Cartouche & Symmetrical Flourishes SVG */}
            <svg
              viewBox="0 0 340 144"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 h-full w-full"
              fill="none"
            >
              {/* Outer elongated antique-gold oval */}
              <ellipse
                cx="170"
                cy="72"
                rx="142"
                ry="60"
                stroke="#B99A62"
                strokeWidth="1.5"
              />
              {/* Inner fine champagne-gold oval */}
              <ellipse
                cx="170"
                cy="72"
                rx="135"
                ry="53"
                stroke="#DFC48C"
                strokeWidth="0.9"
              />

              {/* Left symmetrical royal flourish */}
              <g stroke="#B99A62" strokeWidth="1.1" strokeLinecap="round">
                <path d="M 28 72 C 18 72, 12 64, 16 58 C 19 54, 24 58, 22 63" />
                <path d="M 28 72 C 18 72, 12 80, 16 86 C 19 90, 24 86, 22 81" />
                <path d="M 10 72 L 15 69 L 20 72 L 15 75 Z" fill="#B99A62" />
              </g>

              {/* Right symmetrical royal flourish */}
              <g stroke="#B99A62" strokeWidth="1.1" strokeLinecap="round">
                <path d="M 312 72 C 322 72, 328 64, 324 58 C 321 54, 316 58, 318 63" />
                <path d="M 312 72 C 322 72, 328 80, 324 86 C 321 90, 316 86, 318 81" />
                <path d="M 330 72 L 325 69 L 320 72 L 325 75 Z" fill="#B99A62" />
              </g>

              {/* Subtle ornamental diamond finial at bottom center */}
              <path
                d="M 170 127 L 175 132 L 170 137 L 165 132 Z"
                fill="#FDF6EC"
                stroke="#B99A62"
                strokeWidth="1.1"
              />
              <circle cx="154" cy="131" r="1.4" fill="#B99A62" fillOpacity="0.7" />
              <circle cx="186" cy="131" r="1.4" fill="#B99A62" fillOpacity="0.7" />
            </svg>

            {/* Warm Ivory Transparent Interior + Oval-Clipped Scratch Foil */}
            <div className="relative z-0 flex h-[102px] w-[264px] flex-col items-center justify-center overflow-hidden rounded-[50%] bg-[#FDF6EC]/45 px-4">
              <span className="font-display text-[29px] font-medium leading-none tracking-[0.05em] text-[#143A6B]">
                {WEDDING_DATA.scratchCard.revealedDate[lang]}
              </span>
              <span className="mt-1.5 text-[9.5px] font-medium tracking-[0.22em] text-[#786E66] uppercase">
                {WEDDING_DATA.scratchCard.revealedSub[lang]}
              </span>

              <motion.canvas
                ref={canvasRef}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                animate={{ opacity: revealed ? 0 : 1 }}
                transition={{ duration: 0.7, ease: EASE_SILK }}
                style={{ touchAction: 'none' }}
                className={`absolute inset-0 h-full w-full cursor-pointer select-none ${
                  revealed ? 'pointer-events-none' : ''
                }`}
                aria-label="Scratch to reveal wedding date"
              />
            </div>
          </div>
        </div>

        <div className="mt-2 min-h-[18px]">
          {!revealed && (
            <button
              type="button"
              onClick={() => setRevealed(true)}
              style={{ fontFamily: 'var(--font-sans-en)' }}
              className="cursor-pointer text-[10.5px] tracking-[0.14em] text-[#786E66] underline decoration-[#B99A62]/50 underline-offset-4 transition-colors hover:text-[#143A6B]"
            >
              {WEDDING_DATA.scratchCard.fallbackAction[lang]}
            </button>
          )}
        </div>
      </motion.div>
    </section>
  );
}
