import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../motion/gsapSetup';

interface Particle {
  kind: 'petal' | 'dust';
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  color: string;
  alpha: number;
}

const PETAL_COLORS = ['#E8892B', '#F4A5B5', '#D9798A', '#F2B84B', '#B4532A'];

interface ParticleCanvasProps {
  active: boolean;
  speedMultiplier?: number;
}

/**
 * Single Canvas for dust motes in golden rays and falling petals.
 * Mobile: <=14 petals, <=12 dust motes. Desktop: <=36 petals, <=24 dust motes.
 */
export const ParticleCanvas: React.FC<ParticleCanvasProps> = ({
  active,
  speedMultiplier = 1,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const speedRef = useRef(speedMultiplier);
  speedRef.current = speedMultiplier;

  useEffect(() => {
    if (!active || prefersReducedMotion()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    const isMobile = width < 768;

    const petalCount = isMobile ? 14 : 34;
    const dustCount = isMobile ? 12 : 24;

    const particles: Particle[] = [
      ...Array.from({ length: petalCount }, (): Particle => ({
        kind: 'petal',
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.7,
        vy: 0.7 + Math.random() * 1.1,
        size: 5 + Math.random() * 5.5,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.03,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        alpha: 0.55 + Math.random() * 0.35,
      })),
      ...Array.from({ length: dustCount }, (): Particle => ({
        kind: 'dust',
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -0.25 - Math.random() * 0.35,
        size: 1.2 + Math.random() * 1.8,
        rot: 0,
        vRot: 0,
        color: '#FFE9A3',
        alpha: 0.25 + Math.random() * 0.45,
      })),
    ];

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize, { passive: true });

    let rafId = 0;
    const render = () => {
      if (document.hidden) {
        rafId = requestAnimationFrame(render);
        return;
      }
      const mult = speedRef.current;
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += (p.vx + Math.sin(p.y * 0.012) * 0.3) * mult;
        p.y += p.vy * mult;
        p.rot += p.vRot * mult;

        if (p.kind === 'petal' && p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        } else if (p.kind === 'dust' && p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        if (p.kind === 'petal') {
          ctx.rotate(p.rot);
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.56, 0, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [active]);

  if (!active || prefersReducedMotion()) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
};
