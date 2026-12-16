import { useEffect, useRef } from 'react';

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface AquaticCausticsCanvasProps {
  intensity?: number;
}

/**
 * Lightweight, GPU-friendly HTML5 Canvas rendering organic water-surface
 * light ribbons and cursor-reactive concentric ripples over the palace pool.
 */
export function AquaticCausticsCanvas({ intensity = 1 }: AquaticCausticsCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let isVisible = true;
    const ripples: Ripple[] = [];
    let lastMouseRipple = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastMouseRipple < 90) return;
      lastMouseRipple = now;

      const rect = canvas.getBoundingClientRect();
      if (e.clientY < rect.top || e.clientY > rect.bottom) return;

      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 4,
        maxRadius: 110 + Math.random() * 60,
        alpha: 0.36,
      });
      if (ripples.length > 14) ripples.shift();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let t = 0;
    const draw = () => {
      rafId = requestAnimationFrame(draw);
      if (!isVisible || width === 0 || height === 0) return;

      t += 0.012;
      ctx.clearRect(0, 0, width, height);

      // Subtle undulating golden-teal light ribbons across the lower water plane
      const ribbonCount = 5;
      for (let i = 0; i < ribbonCount; i++) {
        const yBase = height * (0.58 + i * 0.085);
        ctx.beginPath();
        for (let x = 0; x <= width; x += 28) {
          const wave =
            Math.sin(x * 0.008 + t * (0.8 + i * 0.15) + i) * 7 +
            Math.cos(x * 0.014 - t * 0.6) * 4;
          if (x === 0) ctx.moveTo(x, yBase + wave);
          else ctx.lineTo(x, yBase + wave);
        }
        ctx.strokeStyle =
          i % 2 === 0
            ? `rgba(200, 169, 106, ${0.075 * intensity})`
            : `rgba(110, 184, 194, ${0.065 * intensity})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      // Cursor-triggered concentric water ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 1.45;
        r.alpha *= 0.968;

        ctx.beginPath();
        ctx.ellipse(r.x, r.y, r.radius, r.radius * 0.42, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(200, 169, 106, ${r.alpha * intensity})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        if (r.radius >= r.maxRadius || r.alpha < 0.015) {
          ripples.splice(i, 1);
        }
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      observer.disconnect();
    };
  }, [intensity]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9,
      }}
    />
  );
}
