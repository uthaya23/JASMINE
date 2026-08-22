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
  const worldRef = useRef<WorldState>(world);

  useEffect(() => {
    worldRef.current = world;
  }, [world]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);

    // Calm, very subtle, tiny golden/cyan stardust motes
    const motes: GentleMote[] = [];
    const count = 10;

    const colors = ["#FDE68A", "#FEF08A", "#BAE6FD", "#E0F2FE"];

    for (let i = 0; i < count; i++) {
      motes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: -Math.random() * 0.2 - 0.05,
        size: Math.random() * 1.5 + 0.8,
        alpha: Math.random() * 0.35 + 0.15,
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
        m.x += m.vx + Math.sin(time + m.size) * 0.08;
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
        ctx.shadowBlur = 3;
        ctx.fill();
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
      if (animId) cancelAnimationFrame(animId);
      window.removeEventListener("resize", handleResize);
    };
  }, []); // Run once, completely stable

  return (
    <div className="absolute inset-0 pointer-events-none z-[6] overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
};
