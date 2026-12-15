import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

export type ParticleKind = 'petal' | 'gold' | 'firework' | 'lantern';
export type ParticleFieldHandle = {
  burst: (x: number, y: number, kind?: ParticleKind) => void;
};

type P = {
  x: number; y: number; vx: number; vy: number; life: number; max: number;
  size: number; rot: number; vr: number; color: string; kind: ParticleKind; alpha: number; sway: number;
};

function rand(a: number, b: number) { return a + Math.random() * (b - a); }
function pick<T>(arr: T[]) { return arr[Math.floor(Math.random() * arr.length)]; }

const PETAL_COLORS = ['#d84a5b', '#e86b72', '#f2a0a6', '#f7c3a8', '#d46a3a', '#f3d6a6'];
const GOLD_COLORS = ['#f5e3a0', '#e3c87a', '#d4af5a', '#fff6d5'];
const FIRE_COLORS = ['#ffd36a', '#ff9f6a', '#ff6b6b', '#fff0a8', '#ffb86b', '#a8ffcf'];

const ParticleField = forwardRef<ParticleFieldHandle, { mode: 'day' | 'evening' | 'night'; lowEnd: boolean; reduced: boolean }>(
  function ParticleField({ mode, lowEnd, reduced }, ref) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particles = useRef<P[]>([]);
    const raf = useRef(0);
    const sizeRef = useRef({ w: 0, h: 0, dpr: 1 });
    const modeRef = useRef(mode);
    const lowEndRef = useRef(lowEnd);
    const reducedRef = useRef(reduced);

    modeRef.current = mode;
    lowEndRef.current = lowEnd;
    reducedRef.current = reduced;

    useImperativeHandle(ref, () => ({
      burst(x: number, y: number, kind: ParticleKind = 'petal') {
        if (reducedRef.current && kind !== 'firework') {
          // minimal burst for reduced motion
          const n = kind === 'lantern' ? 1 : 6;
          spawnBurst(x, y, kind, n);
          return;
        }
        const base = kind === 'firework' ? 90 : kind === 'lantern' ? 1 : 26;
        const n = lowEndRef.current ? Math.floor(base * 0.45) : base;
        spawnBurst(x, y, kind, n);
      },
    }));

    function spawnBurst(x: number, y: number, kind: ParticleKind, n: number) {
      const arr = particles.current;
      for (let i = 0; i < n; i++) {
        if (kind === 'firework') {
          const ang = rand(0, Math.PI * 2);
          const sp = rand(1.5, 6.5);
          arr.push({ x, y, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp, life: rand(50, 100), max: 100, size: rand(1.5, 3.2), rot: 0, vr: 0, color: pick(FIRE_COLORS), kind, alpha: 1, sway: 0 });
        } else if (kind === 'lantern') {
          arr.push({ x, y, vx: rand(-0.25, 0.25), vy: rand(-1.2, -0.8), life: rand(260, 420), max: 420, size: rand(10, 16), rot: rand(-0.1, 0.1), vr: rand(-0.002, 0.002), color: '#ffcc7a', kind, alpha: 0.95, sway: rand(0, Math.PI * 2) });
        } else if (kind === 'gold') {
          arr.push({ x: x + rand(-40, 40), y: y + rand(-20, 20), vx: rand(-0.8, 0.8), vy: rand(-1.8, -0.4), life: rand(60, 120), max: 120, size: rand(1.5, 3.5), rot: rand(0, Math.PI), vr: rand(-0.05, 0.05), color: pick(GOLD_COLORS), kind, alpha: 1, sway: rand(0, Math.PI * 2) });
        } else {
          arr.push({ x: x + rand(-30, 30), y: y + rand(-20, 10), vx: rand(-1.6, 1.6), vy: rand(-2.2, 0.6), life: rand(90, 160), max: 160, size: rand(5, 10), rot: rand(0, Math.PI * 2), vr: rand(-0.06, 0.06), color: pick(PETAL_COLORS), kind, alpha: 0.95, sway: rand(0, Math.PI * 2) });
        }
      }
      // cap
      if (arr.length > 450) arr.splice(0, arr.length - 450);
    }

    useEffect(() => {
      const canvas = canvasRef.current!;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = window.innerWidth;
        const h = window.innerHeight;
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        canvas.style.width = w + 'px';
        canvas.style.height = h + 'px';
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        sizeRef.current = { w, h, dpr };
      };
      resize();
      window.addEventListener('resize', resize);

      let last = performance.now();
      let accumulator = 0;

      const spawnAmbient = () => {
        if (reducedRef.current) return;
        const { w } = sizeRef.current;
        const arr = particles.current;
        const maxAmbient = lowEndRef.current ? 18 : 40;
        const ambientCount = arr.filter((p) => p.max > 300 && p.kind !== 'lantern').length;
        if (ambientCount >= maxAmbient) return;
        const m = modeRef.current;
        if (m === 'night') {
          // fireflies / stars
          if (Math.random() < 0.5) {
            arr.push({ x: rand(0, w), y: rand(0, sizeRef.current.h * 0.75), vx: rand(-0.2, 0.2), vy: rand(-0.15, 0.15), life: rand(220, 420), max: 420, size: rand(1.2, 2.6), rot: 0, vr: 0, color: pick(['#ffe9a6', '#ffd86a', '#fff4c2']), kind: 'gold', alpha: rand(0.2, 0.7), sway: rand(0, Math.PI * 2) });
          }
        } else {
          // falling petals / gold dust
          if (Math.random() < 0.6) {
            arr.push({ x: rand(-20, w + 20), y: -10, vx: rand(-0.35, 0.35), vy: rand(0.35, 0.9), life: rand(320, 520), max: 520, size: rand(4, 8), rot: rand(0, Math.PI * 2), vr: rand(-0.02, 0.02), color: pick(PETAL_COLORS), kind: 'petal', alpha: 0.75, sway: rand(0, Math.PI * 2) });
          } else {
            arr.push({ x: rand(0, w), y: rand(0, sizeRef.current.h), vx: rand(-0.15, 0.15), vy: rand(-0.2, 0.1), life: rand(260, 420), max: 420, size: rand(1, 2.2), rot: 0, vr: 0, color: pick(GOLD_COLORS), kind: 'gold', alpha: rand(0.15, 0.45), sway: rand(0, Math.PI * 2) });
          }
        }
      };

      const drawPetal = (p: P) => {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha * (p.life / p.max)));
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      const drawGlow = (p: P) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha * Math.min(1, p.life / 40)));
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = p.kind === 'firework' ? 10 : 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };
      const drawLantern = (p: P) => {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        const a = Math.max(0, Math.min(1, p.alpha * Math.min(1, p.life / 60)));
        ctx.globalAlpha = a;
        // glow
        const grd = ctx.createRadialGradient(0, 0, 1, 0, 0, p.size * 2.2);
        grd.addColorStop(0, 'rgba(255,220,130,0.95)');
        grd.addColorStop(1, 'rgba(255,160,60,0)');
        ctx.fillStyle = grd;
        ctx.beginPath(); ctx.arc(0, 0, p.size * 2.2, 0, Math.PI * 2); ctx.fill();
        // body
        ctx.fillStyle = '#ffb85a';
        ctx.beginPath();
        ctx.moveTo(-p.size * 0.55, -p.size * 0.7);
        ctx.quadraticCurveTo(-p.size, 0, -p.size * 0.45, p.size * 0.9);
        ctx.lineTo(p.size * 0.45, p.size * 0.9);
        ctx.quadraticCurveTo(p.size, 0, p.size * 0.55, -p.size * 0.7);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = '#7a3a12';
        ctx.lineWidth = 1;
        ctx.stroke();
        // top
        ctx.fillStyle = '#7a3a12';
        ctx.fillRect(-p.size * 0.35, -p.size * 0.95, p.size * 0.7, p.size * 0.25);
        ctx.restore();
      };

      const tick = (now: number) => {
        raf.current = requestAnimationFrame(tick);
        const dt = Math.min(40, now - last);
        last = now;
        accumulator += dt;
        if (accumulator > 180) {
          spawnAmbient();
          accumulator = 0;
        }
        ctx.clearRect(0, 0, sizeRef.current.w, sizeRef.current.h);
        const arr = particles.current;
        for (let i = arr.length - 1; i >= 0; i--) {
          const p = arr[i];
          p.life -= 1;
          p.sway += 0.02;
          if (p.kind === 'petal') {
            p.x += p.vx + Math.sin(p.sway) * 0.35;
            p.y += p.vy;
            p.rot += p.vr;
            p.vy += 0.003;
            drawPetal(p);
          } else if (p.kind === 'gold') {
            p.x += p.vx + Math.sin(p.sway) * 0.15;
            p.y += p.vy;
            if (p.max > 300) { p.alpha = 0.2 + (Math.sin(p.sway * 1.3) + 1) * 0.2; }
            drawGlow(p);
          } else if (p.kind === 'firework') {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.04;
            p.vx *= 0.985;
            p.vy *= 0.985;
            drawGlow(p);
          } else if (p.kind === 'lantern') {
            p.x += p.vx + Math.sin(p.sway) * 0.25;
            p.y += p.vy;
            p.rot += p.vr;
            drawLantern(p);
          }
          if (p.life <= 0 || p.y > sizeRef.current.h + 40 || p.y < -120) arr.splice(i, 1);
        }
      };
      raf.current = requestAnimationFrame(tick);

      const onVis = () => { if (document.hidden) { cancelAnimationFrame(raf.current); } else { last = performance.now(); raf.current = requestAnimationFrame(tick); } };
      document.addEventListener('visibilitychange', onVis);

      return () => {
        cancelAnimationFrame(raf.current);
        window.removeEventListener('resize', resize);
        document.removeEventListener('visibilitychange', onVis);
      };
    }, []);

    return <canvas ref={canvasRef} className="particle-canvas" aria-hidden="true" />;
  }
);

export default ParticleField;
