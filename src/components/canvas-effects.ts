/**
 * canvas-effects.ts — Hiệu ứng sao đêm và pháo hoa giấy dịu nhẹ bằng Canvas
 */

interface StarParticle {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
}

interface ConfettiParticle {
  x: number;
  y: number;
  w: number;
  h: number;
  vy: number;
  vx: number;
  rot: number;
  vrot: number;
  color: string;
  alpha: number;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  decay: number;
  rot: number;
}

interface CelebrateDetail {
  x?: number;
  y?: number;
  count?: number;
}

export function initCanvasEffects(canvas: HTMLCanvasElement | null): () => void {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const canvasEl = canvas;
  const c2d = ctx;

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reducedMotionQuery.matches) {
    canvasEl.style.display = 'none';
    return () => {};
  }

  let width = 0;
  let height = 0;
  let rafId = 0;
  let paused = false;

  const palette = ['#FFD166', '#FF6B42', '#FFF8EC', '#FF9F68', '#FFE8A3'];
  let stars: StarParticle[] = [];
  let confetti: ConfettiParticle[] = [];
  const bursts: BurstParticle[] = [];

  function createConfetti(randomY = false): ConfettiParticle {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -14,
      w: 5 + Math.random() * 5,
      h: 3 + Math.random() * 3,
      vy: 0.45 + Math.random() * 0.75,
      vx: (Math.random() - 0.5) * 0.45,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.04,
      color: palette[Math.floor(Math.random() * palette.length)],
      alpha: 0.28 + Math.random() * 0.42
    };
  }

  function resize(): void {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvasEl.width = Math.floor(width * dpr);
    canvasEl.height = Math.floor(height * dpr);
    canvasEl.style.width = `${width}px`;
    canvasEl.style.height = `${height}px`;
    c2d.setTransform(dpr, 0, 0, dpr, 0, 0);

    const starCount = Math.min(60, Math.floor((width * height) / 22000));
    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height * 0.72,
      r: 0.8 + Math.random() * 1.5,
      alpha: 0.25 + Math.random() * 0.55,
      speed: 0.008 + Math.random() * 0.015,
      phase: Math.random() * Math.PI * 2
    }));

    const confettiCount = width < 768 ? 18 : 30;
    confetti = Array.from({ length: confettiCount }, () => createConfetti(true));
  }

  function triggerBurst(originX = width * 0.5, originY = height * 0.42, count = 28): void {
    if (reducedMotionQuery.matches) return;
    for (let i = 0; i < count; i += 1) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
      const speed = 2.2 + Math.random() * 4.2;
      bursts.push({
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: 3 + Math.random() * 4,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1,
        decay: 0.014 + Math.random() * 0.012,
        rot: Math.random() * Math.PI
      });
    }
  }

  let tick = 0;
  function render(): void {
    if (paused) return;
    tick += 1;
    ctx!.clearRect(0, 0, width, height);

    for (const s of stars) {
      const twinkle = 0.55 + Math.sin(tick * s.speed + s.phase) * 0.45;
      ctx!.beginPath();
      ctx!.fillStyle = `rgba(255, 248, 236, ${s.alpha * twinkle})`;
      ctx!.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx!.fill();
    }

    for (let i = 0; i < confetti.length; i += 1) {
      const c = confetti[i];
      c.y += c.vy;
      c.x += c.vx + Math.sin(tick * 0.015 + i) * 0.2;
      c.rot += c.vrot;
      if (c.y > height + 16) {
        confetti[i] = createConfetti(false);
        continue;
      }
      ctx!.save();
      ctx!.translate(c.x, c.y);
      ctx!.rotate(c.rot);
      ctx!.globalAlpha = c.alpha;
      ctx!.fillStyle = c.color;
      ctx!.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx!.restore();
    }

    for (let i = bursts.length - 1; i >= 0; i -= 1) {
      const b = bursts[i];
      b.x += b.vx;
      b.y += b.vy;
      b.vy += 0.09;
      b.life -= b.decay;
      if (b.life <= 0) {
        bursts.splice(i, 1);
        continue;
      }
      ctx!.save();
      ctx!.translate(b.x, b.y);
      ctx!.rotate(b.rot + tick * 0.05);
      ctx!.globalAlpha = Math.max(0, b.life);
      ctx!.fillStyle = b.color;
      ctx!.fillRect(-b.size / 2, -b.size / 2, b.size, b.size * 0.65);
      ctx!.restore();
    }

    rafId = requestAnimationFrame(render);
  }

  function handleVisibility(): void {
    paused = document.hidden;
    if (!paused) {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(render);
    }
  }

  function handleCelebrate(e: Event): void {
    const detail = (e as CustomEvent<CelebrateDetail>).detail || {};
    triggerBurst(detail.x ?? width * 0.5, detail.y ?? height * 0.42, detail.count ?? 32);
  }

  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', handleVisibility);
  window.addEventListener('tatnien:celebrate', handleCelebrate);
  rafId = requestAnimationFrame(render);

  return () => {
    cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    document.removeEventListener('visibilitychange', handleVisibility);
    window.removeEventListener('tatnien:celebrate', handleCelebrate);
  };
}
