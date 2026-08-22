"use client";

import React, { useEffect, useRef } from "react";
import { WorldState } from "@/types/world";

interface ActWorldCanvasProps {
  world: WorldState;
}

interface GentleMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  color: string;
}

export const ActWorldCanvas: React.FC<ActWorldCanvasProps> = ({ world }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { actId, isReducedMotion, waterRipples } = world;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);

    // Calm, very subtle, tiny golden/cyan stardust motes (NO large white fast-flying shapes)
    const motes: GentleMote[] = [];
    const count = 12; // Minimal, calm count

    const colors =
      actId === 2
        ? ["#FDA4AF", "#FDE68A", "#FED7AA"]
        : actId === 3
        ? ["#FDE68A", "#E9D5FF", "#C084FC"]
        : ["#FEF08A", "#BAE6FD", "#E0F2FE"];

    for (let i = 0; i < count; i++) {
      motes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.15, // Extremely slow, calm drift
        vy: -Math.random() * 0.2 - 0.05,  // Slow upward float
        size: Math.random() * 1.5 + 1.0,  // Tiny micro-points
        alpha: Math.random() * 0.35 + 0.15, // Soft, non-intrusive opacity
        color: colors[i % colors.length],
      });
    }

    let animId: number;
    let time = 0;

    const render = () => {
      time += 0.01;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.clearRect(0, 0, width, height);

      // Render calm, gentle micro-stardust
      motes.forEach((m) => {
        m.x += m.vx + Math.sin(time + m.size) * 0.1;
        m.y += m.vy;

        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;

        ctx.save();
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
        ctx.fillStyle = m.color;
        ctx.globalAlpha = m.alpha;
        ctx.shadowColor = m.color;
        ctx.shadowBlur = 4;
        ctx.fill();
        ctx.restore();
      });

      // Render concentric water ripples (subtle)
      waterRipples.forEach((ripple) => {
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(ripple.x, ripple.y, ripple.radius * 1.8, ripple.radius * 0.6, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${ripple.alpha * 0.5})`;
        ctx.lineWidth = 1.2;
        ctx.shadowColor = "#38BDF8";
        ctx.shadowBlur = 6;
        ctx.stroke();
        ctx.restore();
      });

      animId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, [actId, waterRipples, isReducedMotion]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    world.addWaterRipple(e.clientX, e.clientY);
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-[6] overflow-hidden">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        className="absolute inset-0 w-full h-full pointer-events-auto"
      />
    </div>
  );
};
