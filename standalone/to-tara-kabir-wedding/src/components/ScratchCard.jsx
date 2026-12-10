import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { RotateCcw, Sparkles } from "lucide-react";
import { weddingConfig } from "../data/weddingConfig";

export function ScratchCard() {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const strokeCountRef = useRef(0);
  const [revealed, setRevealed] = useState(false);

  const paintGoldFoil = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    ctx.globalCompositeOperation = "source-over";

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#D8C49D");
    grad.addColorStop(0.5, "#B89A64");
    grad.addColorStop(1, "#D8C49D");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle foil grain
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    for (let i = 0; i < 160; i++) {
      ctx.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }

    ctx.fillStyle = "#443A33";
    ctx.font = "500 13px 'DM Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(weddingConfig.scratchCard.instruction.toUpperCase(), w / 2, h / 2 + 4);
  }, []);

  useEffect(() => {
    paintGoldFoil();
  }, [paintGoldFoil]);

  const checkProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    const total = data.length / 4;
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] === 0) cleared++;
    }
    const ratio = cleared / (total / 4);
    if (ratio > 0.38) {
      setRevealed(true);
    }
  };

  const scratchAt = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    strokeCountRef.current += 1;
    if (strokeCountRef.current % 6 === 0) {
      checkProgress();
    }
  };

  const handleReset = () => {
    strokeCountRef.current = 0;
    setRevealed(false);
    window.setTimeout(paintGoldFoil, 30);
  };

  return (
    <section className="champagne-paper relative overflow-hidden py-20 text-royal-ink md:py-28">
      <div className="mx-auto max-w-2xl px-6 text-center">
        <p className="font-label text-[11px] uppercase tracking-[0.3em] text-royal-gold">
          Royal Stationery
        </p>
        <h2
          className="mt-2 font-serif font-medium text-royal-ink"
          style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)" }}
        >
          {weddingConfig.scratchCard.heading}
        </h2>
        <p className="mt-2 font-sans text-sm text-royal-ink/75 sm:text-base">
          {weddingConfig.scratchCard.supporting}
        </p>

        {/* Scratch Card Plaque */}
        <div className="relative mx-auto mt-10 max-w-md border border-royal-gold/60 bg-royal-pearl p-4 shadow-[0_18px_40px_rgba(68,58,51,0.1)]">
          <div className="relative flex h-44 items-center justify-center overflow-hidden border border-royal-gold/30 bg-royal-ivory px-6 text-center">
            {/* Underlying Secret Message */}
            <motion.div
              animate={revealed ? { scale: 1, opacity: 1 } : { scale: 0.96, opacity: 0.85 }}
              transition={{ duration: 0.45 }}
              className="flex flex-col items-center"
            >
              <Sparkles className="mb-2 h-5 w-5 text-royal-gold" />
              <p className="font-serif text-xl italic leading-relaxed text-royal-wine">
                “{weddingConfig.scratchCard.secretMessage}”
              </p>
            </motion.div>

            {/* Interactive Gold Foil Canvas */}
            <canvas
              ref={canvasRef}
              width={400}
              height={176}
              aria-label="Gold foil scratch card surface"
              onPointerDown={(e) => {
                isDrawingRef.current = true;
                scratchAt(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (isDrawingRef.current) scratchAt(e.clientX, e.clientY);
              }}
              onPointerUp={() => {
                isDrawingRef.current = false;
                checkProgress();
              }}
              onPointerLeave={() => {
                isDrawingRef.current = false;
              }}
              onTouchMove={(e) => {
                if (e.touches[0]) {
                  scratchAt(e.touches[0].clientX, e.touches[0].clientY);
                }
              }}
              className={`absolute inset-0 h-full w-full cursor-crosshair touch-none transition-opacity duration-500 ${
                revealed ? "pointer-events-none opacity-0" : "opacity-100"
              }`}
            />
          </div>

          {revealed && (
            <button
              type="button"
              onClick={handleReset}
              className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 font-label text-[11px] uppercase tracking-[0.2em] text-royal-wine/80 hover:text-royal-ink"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{weddingConfig.scratchCard.resetLabel}</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
