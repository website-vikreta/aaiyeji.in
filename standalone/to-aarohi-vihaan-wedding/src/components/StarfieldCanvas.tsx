'use client';

import React, { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

export default function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let shooting: ShootingStar | null = null;
    let nextShootAt = performance.now() + 9000;
    let rafId = 0;
    let isPaused = document.hidden;

    const initStars = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 70 : 140;
      stars = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.7 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.6 + Math.random() * 1.4,
        color: i % 5 === 0 ? '#E3C98B' : i % 3 === 0 ? '#C9D1E6' : '#F4F1E8',
      }));
    };

    const drawFrame = (now: number) => {
      if (isPaused) return;
      ctx.clearRect(0, 0, width, height);

      for (const s of stars) {
        const alpha = prefersReduced
          ? 0.65
          : 0.35 + 0.6 * (0.5 + 0.5 * Math.sin((now / 1000) * s.speed + s.phase));
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        if (!shooting && now >= nextShootAt) {
          shooting = {
            x: width * (0.15 + Math.random() * 0.55),
            y: height * (0.08 + Math.random() * 0.25),
            vx: 5.2,
            vy: 2.6,
            life: 0,
            maxLife: 45,
          };
          nextShootAt = now + 10000 + Math.random() * 5000;
        }

        if (shooting) {
          shooting.x += shooting.vx;
          shooting.y += shooting.vy;
          shooting.life += 1;
          const progress = shooting.life / shooting.maxLife;
          ctx.globalAlpha = Math.max(0, 1 - progress);
          ctx.strokeStyle = '#F4F1E8';
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(shooting.x, shooting.y);
          ctx.lineTo(shooting.x - shooting.vx * 6, shooting.y - shooting.vy * 6);
          ctx.stroke();
          if (shooting.life >= shooting.maxLife) shooting = null;
        }
      }

      ctx.globalAlpha = 1;
      if (!prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const onVisibility = () => {
      isPaused = document.hidden;
      if (!isPaused && !prefersReduced) {
        rafId = requestAnimationFrame(drawFrame);
      } else {
        cancelAnimationFrame(rafId);
      }
    };

    initStars();
    if (prefersReduced) {
      drawFrame(performance.now());
    } else {
      rafId = requestAnimationFrame(drawFrame);
    }

    window.addEventListener('resize', initStars);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', initStars);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
