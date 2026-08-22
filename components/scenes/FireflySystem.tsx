"use client";

import React, { useEffect, useRef } from "react";
import { WorldState } from "@/types/world";

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  pulseSpeed: number;
  pulsePhase: number;
  color: string;
}

interface FireflySystemProps {
  world: WorldState;
}

export const FireflySystem: React.FC<FireflySystemProps> = ({ world }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { audio, isMobile } = world;

  const firefliesRef = useRef<Firefly[]>([]);

  // Initialize a small, calm number of ambient fireflies
  useEffect(() => {
    const count = isMobile ? 12 : 22;
    const colors = ["#FEF08A", "#FDE68A", "#67E8F9", "#BAE6FD"];

    const list: Firefly[] = [];
    for (let i = 0; i < count; i++) {
      list.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - 0.5) * 0.25, // Slow calm drift
        vy: (Math.random() - 0.5) * 0.25,
        radius: Math.random() * 1.5 + 0.8, // Small, delicate points
        alpha: Math.random() * 0.5 + 0.2,
        pulseSpeed: Math.random() * 0.02 + 0.01,
        pulsePhase: Math.random() * Math.PI * 2,
        color: colors[i % colors.length],
      });
    }

    firefliesRef.current = list;
  }, [isMobile]);

  // Main Canvas Render Loop (No fast chasing, pure calm ambient floating)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener("resize", handleResize);

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const fireflies = firefliesRef.current;
      const audioBoost = audio.smoothedMid * 0.3;

      for (let i = 0; i < fireflies.length; i++) {
        const f = fireflies[i];

        // Calm, continuous gentle ambient float
        f.x += f.vx;
        f.y += f.vy;

        // Screen Wrap
        if (f.x < -10) f.x = canvas.width + 10;
        if (f.x > canvas.width + 10) f.x = -10;
        if (f.y < -10) f.y = canvas.height + 10;
        if (f.y > canvas.height + 10) f.y = -10;

        // Pulse Alpha
        f.pulsePhase += f.pulseSpeed;
        const currentAlpha = Math.max(0.1, Math.min(0.8, Math.sin(f.pulsePhase) * 0.3 + 0.4 + audioBoost * 0.2));

        // Draw Glowing Firefly
        ctx.save();
        ctx.globalAlpha = currentAlpha;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = f.color;
        ctx.shadowColor = f.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [audio.smoothedMid]);

  return <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-[6]" />;
};
