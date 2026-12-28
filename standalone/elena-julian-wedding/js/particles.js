/**
 * Delicate Rose Petals & Champagne Gold Sparkle Particle System
 * Respects prefers-reduced-motion automatically.
 */

window.WeddingApp = window.WeddingApp || {};
window.WeddingApp.PetalParticles = class PetalParticles {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.particles = [];
    this.rafId = null;
    this.reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.colors = [
      "rgba(114, 29, 53, 0.85)",  // Black Cherry velvet petal
      "rgba(185, 133, 124, 0.82)", // Rose Gold petal
      "rgba(239, 225, 206, 0.88)", // Champagne petal
      "rgba(255, 250, 244, 0.92)", // Romantic white glow spark
    ];

    this.resize();
    window.addEventListener("resize", () => this.resize());
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  burst(originX = this.width / 2, originY = this.height / 2, count = 36) {
    if (this.reducedMotion) return;

    for (let i = 0; i < count; i += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.6 + Math.random() * 4.8;
      const isSpark = i % 4 === 0;

      this.particles.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.8,
        size: isSpark ? 2.5 + Math.random() * 2.5 : 5 + Math.random() * 7,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.08,
        gravity: isSpark ? 0.03 : 0.055,
        drag: 0.985,
        alpha: 1,
        decay: 0.008 + Math.random() * 0.007,
        color: isSpark ? this.colors[3] : this.colors[i % 3],
        isSpark,
      });
    }

    if (!this.rafId) {
      this.animate();
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    this.particles = this.particles.filter((p) => {
      p.vx *= p.drag;
      p.vy = p.vy * p.drag + p.gravity;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vRot;
      p.alpha -= p.decay;

      if (p.alpha <= 0) return false;

      this.ctx.save();
      this.ctx.globalAlpha = Math.max(p.alpha, 0);
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate(p.rotation);
      this.ctx.fillStyle = p.color;

      if (p.isSpark) {
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        this.ctx.fill();
      } else {
        // Organic rose petal curve
        this.ctx.beginPath();
        this.ctx.moveTo(0, -p.size);
        this.ctx.bezierCurveTo(p.size, -p.size * 0.6, p.size, p.size * 0.7, 0, p.size);
        this.ctx.bezierCurveTo(-p.size, p.size * 0.7, -p.size, -p.size * 0.6, 0, -p.size);
        this.ctx.fill();
      }

      this.ctx.restore();
      return true;
    });

    if (this.particles.length > 0) {
      this.rafId = requestAnimationFrame(() => this.animate());
    } else {
      this.rafId = null;
    }
  }
}
