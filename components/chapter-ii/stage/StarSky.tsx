"use client";

import { useEffect, useRef } from "react";

interface Props {
  /** When true, stars ignite one by one (used by the opening). */
  ignite?: boolean;
  reducedMotion: boolean;
  /** 0 = cool silver sky, 1 = warmer golden stars. */
  warmth?: number;
  className?: string;
}

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  gold: boolean;
  igniteAt: number;
}

const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

/** A hand-tuned canvas star field with twinkle and the occasional shooting star. */
export default function StarSky({ ignite = false, reducedMotion, warmth = 0, className }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const warmthRef = useRef(warmth);
  warmthRef.current = warmth;

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let stars: Star[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    const born = performance.now();
    let shooting: { x: number; y: number; vx: number; vy: number; life: number } | null = null;
    let nextShoot = born + 5000;

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const rand = seeded(24082024);
      const count = Math.min(420, Math.round((w * h) / 2600));
      stars = Array.from({ length: count }, () => {
        const y = Math.pow(rand(), 1.35); // denser near the top of the sky
        return {
          x: rand(),
          y,
          r: rand() < 0.06 ? 1.1 + rand() * 0.9 : 0.35 + rand() * 0.75,
          phase: rand() * Math.PI * 2,
          speed: 0.4 + rand() * 1.4,
          gold: rand() < 0.16,
          igniteAt: ignite ? 200 + y * 1800 + rand() * 1600 : 0,
        };
      });
    };

    const draw = (now: number) => {
      const t = (now - born) / 1000;
      ctx.clearRect(0, 0, w, h);
      const warm = warmthRef.current;
      for (const s of stars) {
        const age = now - born - s.igniteAt;
        if (age < 0) continue;
        const lit = Math.min(1, age / 700);
        const tw = reducedMotion ? 0.8 : 0.55 + 0.45 * Math.sin(t * s.speed + s.phase);
        const alpha = lit * tw * (1 - s.y * 0.55);
        const gold = s.gold || (warm > 0 && s.phase < warm * 2);
        ctx.fillStyle = gold ? `rgba(244,214,160,${alpha})` : `rgba(226,232,248,${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
        if (s.r > 1.2) {
          ctx.globalAlpha = alpha * 0.18;
          ctx.beginPath();
          ctx.arc(s.x * w, s.y * h, s.r * 4, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }

      if (!reducedMotion) {
        if (!shooting && now > nextShoot) {
          shooting = { x: 0.15 + Math.random() * 0.6, y: 0.05 + Math.random() * 0.2, vx: 0.5, vy: 0.22, life: 0 };
        }
        if (shooting) {
          shooting.life += 1 / 60;
          const p = shooting.life / 0.9;
          const x = (shooting.x + shooting.vx * shooting.life) * w;
          const y = (shooting.y + shooting.vy * shooting.life) * h;
          const grad = ctx.createLinearGradient(x, y, x - 90, y - 40);
          const a = Math.sin(Math.min(1, p) * Math.PI);
          grad.addColorStop(0, `rgba(255,240,210,${0.85 * a})`);
          grad.addColorStop(1, "rgba(255,240,210,0)");
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x - 90, y - 40);
          ctx.stroke();
          if (p >= 1) {
            shooting = null;
            nextShoot = now + 9000 + Math.random() * 9000;
          }
        }
      }
    };

    const loop = (now: number) => {
      draw(now);
      raf = requestAnimationFrame(loop);
    };

    build();
    if (reducedMotion) {
      draw(born + 10000);
    } else {
      raf = requestAnimationFrame(loop);
    }

    const onResize = () => {
      build();
      if (reducedMotion) draw(born + 10000);
    };
    const onVisibility = () => {
      if (reducedMotion) return;
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(loop);
    };
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [ignite, reducedMotion]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
