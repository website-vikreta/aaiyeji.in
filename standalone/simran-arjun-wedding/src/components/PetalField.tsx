'use client';

import React, { useEffect, useRef } from 'react';

interface PetalParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  size: number;
  spriteIdx: number;
  alpha: number;
  life?: number;
  maxLife?: number;
}

const PETAL_SRCS = [
  '/to-simran-arjun-wedding/assets/petals/petal-01.webp',
  '/to-simran-arjun-wedding/assets/petals/petal-02.webp',
  '/to-simran-arjun-wedding/assets/petals/petal-03.webp',
  '/to-simran-arjun-wedding/assets/petals/petal-04.webp',
  '/to-simran-arjun-wedding/assets/petals/petal-05.webp',
  '/to-simran-arjun-wedding/assets/petals/petal-06.webp',
];

export default function PetalField({
  reducedMotion = false,
  lowEnd = false,
}: {
  reducedMotion?: boolean;
  lowEnd?: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (reducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    const maxParticles = lowEnd ? 10 : isMobile ? 18 : 30;
    const ambientCount = lowEnd ? 5 : isMobile ? 8 : 11;

    const images = PETAL_SRCS.map((src) => {
      const img = new Image();
      img.src = src;
      return img;
    });

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const particles: PetalParticle[] = Array.from({ length: ambientCount }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: 0.5 + Math.random() * 0.65,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.02,
      size: 16 + (i % 4) * 5,
      spriteIdx: i % images.length,
      alpha: 0.65 + Math.random() * 0.25,
    }));

    let lastScrollY = window.scrollY;
    let scrollVel = 0;

    const onScroll = () => {
      const dy = window.scrollY - lastScrollY;
      scrollVel = Math.max(-6, Math.min(6, dy * 0.12));
      lastScrollY = window.scrollY;
    };

    const spawnBurst = (clientX: number, clientY: number, count: number) => {
      for (let i = 0; i < count; i++) {
        if (particles.length >= maxParticles) break;
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const speed = 1.1 + Math.random() * 2.2;
        particles.push({
          x: clientX,
          y: clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.8,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.08,
          size: 16 + Math.random() * 10,
          spriteIdx: i % images.length,
          alpha: 0.95,
          life: 0,
          maxLife: 150, // ~2.5s at 60fps
        });
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      spawnBurst(e.clientX, e.clientY, isMobile ? 4 : 5);
    };

    let trailThrottle = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (isMobile || lowEnd) return;
      const now = performance.now();
      if (now - trailThrottle < 420) return;
      trailThrottle = now;
      if (particles.length < maxParticles) {
        spawnBurst(e.clientX, e.clientY, 1);
      }
    };

    let hidden = document.hidden;
    const onVisibility = () => {
      hidden = document.hidden;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    let rafId = 0;
    const tick = () => {
      if (!hidden) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        scrollVel *= 0.94;

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx + Math.sin(p.y * 0.014) * 0.35 + scrollVel * 0.4;
          p.y += p.vy + Math.abs(scrollVel) * 0.12;
          p.rot += p.vRot;

          if (p.maxLife !== undefined && p.life !== undefined) {
            p.life += 1;
            p.vy += 0.02;
            p.alpha = Math.max(0, 1 - p.life / p.maxLife);
            if (p.life >= p.maxLife) {
              particles.splice(i, 1);
              continue;
            }
          } else {
            if (p.y > canvas.height + 24) {
              p.y = -20;
              p.x = Math.random() * canvas.width;
            }
            if (p.x > canvas.width + 24) p.x = -20;
            if (p.x < -24) p.x = canvas.width + 20;
          }

          const img = images[p.spriteIdx];
          if (img && img.complete && img.naturalWidth > 0) {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = p.alpha;
            ctx.drawImage(img, -p.size / 2, -p.size / 2, p.size, p.size);
            ctx.restore();
          }
        }
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reducedMotion, lowEnd]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 w-full h-full z-30"
    />
  );
}
