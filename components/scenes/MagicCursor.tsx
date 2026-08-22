"use client";

import React, { useEffect, useRef } from "react";
import { WorldState } from "@/types/world";

interface CursorParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

interface InkPoint {
  x: number;
  y: number;
  alpha: number;
}

interface MagicCursorProps {
  world: WorldState;
}

export const MagicCursor: React.FC<MagicCursorProps> = ({ world }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const particlesRef = useRef<CursorParticle[]>([]);
  const inkTrailRef = useRef<InkPoint[]>([]);
  const lastPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const animIdRef = useRef<number | null>(null);

  const { isMobile, isReducedMotion, mousePos } = world;

  useEffect(() => {
    if (isMobile || isReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#FDE68A", "#F59E0B", "#38BDF8", "#BAE6FD", "#FFFFFF", "#F472B6"];

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    window.addEventListener("resize", handleResize);

    const dx = mousePos.x - lastPosRef.current.x;
    const dy = mousePos.y - lastPosRef.current.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist > 6 && mousePos.x > 0 && mousePos.y > 0) {
      lastPosRef.current = { x: mousePos.x, y: mousePos.y };

      // Add Magic Ink Point
      inkTrailRef.current.push({ x: mousePos.x, y: mousePos.y, alpha: 1.0 });
      if (inkTrailRef.current.length > 25) inkTrailRef.current.shift();

      // Add Golden Fairy Dust Particles
      const count = Math.min(2, Math.floor(dist / 10));
      for (let i = 0; i < count; i++) {
        if (particlesRef.current.length < 40) {
          particlesRef.current.push({
            x: mousePos.x + (Math.random() - 0.5) * 10,
            y: mousePos.y + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 0.9,
            vy: (Math.random() - 0.5) * 0.9 + 0.35,
            size: Math.random() * 2.8 + 1.2,
            alpha: 0.95,
            color: colors[Math.floor(Math.random() * colors.length)],
          });
        }
      }
    }

    return () => window.removeEventListener("resize", handleResize);
  }, [mousePos, isMobile, isReducedMotion]);

  useEffect(() => {
    if (isMobile || isReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 1. Draw Magic Ink Glowing Calligraphic Trail
      if (inkTrailRef.current.length > 1) {
        ctx.save();
        ctx.beginPath();
        inkTrailRef.current.forEach((pt, idx) => {
          pt.alpha -= 0.035;
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.strokeStyle = "rgba(253, 230, 138, 0.6)";
        ctx.lineWidth = 2.4;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.shadowColor = "#F59E0B";
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.restore();

        // Clean dead ink points
        inkTrailRef.current = inkTrailRef.current.filter((p) => p.alpha > 0);
      }

      // 2. Draw Golden Fairy Dust
      for (let i = particlesRef.current.length - 1; i >= 0; i--) {
        const p = particlesRef.current[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.024;

        if (p.alpha <= 0) {
          particlesRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.restore();
      }

      animIdRef.current = requestAnimationFrame(render);
    };

    render();
    return () => {
      if (animIdRef.current) cancelAnimationFrame(animIdRef.current);
    };
  }, [isMobile, isReducedMotion]);

  if (isMobile || isReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-50"
    />
  );
};
