import React, { useEffect, useRef } from 'react';
import styles from './FloatingPetals.module.css';

interface FloatingPetalsProps {
  depth?: 'background' | 'foreground';
  density?: 'light' | 'medium';
}

interface PetalParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  angle: number;
  spin: number;
  swayPhase: number;
  swayAmp: number;
  kind: 'blush' | 'powder-blue' | 'lavender' | 'gold-fleck';
  opacity: number;
}

/**
 * Restrained botanical petal & gold-leaf fleck drift over ivory paper.
 * Runs strictly behind main content and respects prefers-reduced-motion.
 */
export const FloatingPetals: React.FC<FloatingPetalsProps> = ({
  depth = 'background',
  density = 'light',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let w = window.innerWidth;
    let h = window.innerHeight;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const isMobile = w < 680;
    const count = density === 'light' ? (isMobile ? 16 : 26) : isMobile ? 22 : 34;

    const kinds: PetalParticle['kind'][] = [
      'blush',
      'blush',
      'powder-blue',
      'powder-blue',
      'lavender',
      'gold-fleck',
    ];

    const spawn = (randomY: boolean): PetalParticle => {
      const kind = kinds[Math.floor(Math.random() * kinds.length)];
      const isFleck = kind === 'gold-fleck';
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -20 - Math.random() * 60,
        vx: (Math.random() - 0.4) * (isFleck ? 0.14 : 0.28),
        vy: isFleck ? 0.16 + Math.random() * 0.2 : 0.28 + Math.random() * 0.34,
        size: isFleck ? 1.8 + Math.random() * 1.6 : 4.5 + Math.random() * 4.5,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.015,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: isFleck ? 0.18 : 0.42 + Math.random() * 0.45,
        kind,
        opacity: isFleck ? 0.42 : 0.32,
      };
    };

    const particles: PetalParticle[] = Array.from({ length: count }, () => spawn(true));

    const drawParticle = (p: PetalParticle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      const tilt = 0.56 + 0.32 * Math.sin(p.swayPhase * 1.2);
      ctx.scale(1, tilt);

      if (p.kind === 'gold-fleck') {
        ctx.fillStyle = `rgba(182, 141, 64, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }

      const [c1, c2] =
        p.kind === 'blush'
          ? [`rgba(232, 178, 194, ${p.opacity})`, `rgba(216, 148, 168, ${p.opacity})`]
          : p.kind === 'powder-blue'
          ? [`rgba(202, 224, 242, ${p.opacity})`, `rgba(148, 188, 222, ${p.opacity})`]
          : [`rgba(188, 178, 212, ${p.opacity})`, `rgba(157, 147, 184, ${p.opacity})`];

      const grad = ctx.createLinearGradient(-p.size, 0, p.size, 0);
      grad.addColorStop(0, c1);
      grad.addColorStop(1, c2);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.88, -p.size * 0.5, p.size * 0.8, p.size * 0.58, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.58, -p.size * 0.88, -p.size * 0.5, 0, -p.size);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.swayPhase += 0.013;
        p.x += p.vx + Math.sin(p.swayPhase) * p.swayAmp;
        p.y += p.vy;
        p.angle += p.spin;
        if (p.y > h + 28 || p.x < -36 || p.x > w + 36) {
          particles[i] = spawn(false);
        }
        drawParticle(particles[i]);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [depth, density]);

  return (
    <canvas
      ref={canvasRef}
      className={`${styles.canvas} ${
        depth === 'foreground' ? styles.foreground : styles.background
      }`}
      aria-hidden="true"
    />
  );
};
