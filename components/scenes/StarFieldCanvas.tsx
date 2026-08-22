"use client";

import React, { useEffect, useRef } from "react";
import { WorldState } from "@/types/world";

interface Star {
  id: number;
  x: number;
  y: number;
  radius: number;
  baseRadius: number;
  alpha: number;
  twinkleSpeed: number;
  color: string;
}

interface ShootingStar {
  x: number;
  y: number;
  length: number;
  speed: number;
  angle: number;
  alpha: number;
  color: string;
}

interface FallingHeart {
  x: number;
  y: number;
  size: number;
  speed: number;
  alpha: number;
  color: string;
}

interface StarFieldCanvasProps {
  world: WorldState;
}

export const StarFieldCanvas: React.FC<StarFieldCanvasProps> = ({ world }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const starsRef = useRef<Star[]>([]);
  const shootingStarsRef = useRef<ShootingStar[]>([]);
  const fallingHeartsRef = useRef<FallingHeart[]>([]);
  const animIdRef = useRef<number | null>(null);
  const worldRef = useRef<WorldState>(world);

  // Keep world reference up to date without restarting canvas render loop
  useEffect(() => {
    worldRef.current = world;
  }, [world]);

  const isMobile = world.isMobile;
  const accentColor = world.currentSong.themeColor.accent;

  // Initialize stars once
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);

    const count = isMobile ? 65 : 180;
    const starColors = ["#ffffff", "#fef08a", "#bae6fd", "#fbcfe8", "#e0e7ff"];
    const stars: Star[] = [];

    for (let i = 0; i < count; i++) {
      const r = Math.random() * 1.6 + 0.6;
      stars.push({
        id: i,
        x: Math.random() * width,
        y: Math.random() * height * 0.75,
        radius: r,
        baseRadius: r,
        alpha: Math.random() * 0.7 + 0.3,
        twinkleSpeed: Math.random() * 0.03 + 0.01,
        color: starColors[Math.floor(Math.random() * starColors.length)],
      });
    }
    starsRef.current = stars;

    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isMobile]);

  // Shooting Stars Spawner
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.4 && canvasRef.current) {
        const width = canvasRef.current.width;
        shootingStarsRef.current.push({
          x: Math.random() * width * 0.85 + width * 0.05,
          y: Math.random() * 120,
          length: Math.random() * 100 + 60,
          speed: Math.random() * 6 + 7,
          angle: Math.PI / 4 + (Math.random() - 0.5) * 0.2,
          alpha: 1,
          color: Math.random() > 0.5 ? "#FDE68A" : "#FFFFFF",
        });
      }
    }, 3800);

    return () => clearInterval(interval);
  }, []);

  // Heart Rain Spawner
  useEffect(() => {
    if (!world.isHeartRain) return;

    const interval = setInterval(() => {
      if (canvasRef.current) {
        const width = canvasRef.current.width;
        fallingHeartsRef.current.push({
          x: Math.random() * width,
          y: -20,
          size: Math.random() * 8 + 6,
          speed: Math.random() * 3 + 2,
          alpha: 0.9,
          color: Math.random() > 0.5 ? "#FB7185" : "#F43F5E",
        });
      }
    }, 200);

    return () => clearInterval(interval);
  }, [world.isHeartRain]);

  // Render Loop - Continuous and Stably Mounted
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let time = 0;

    const render = () => {
      time += 0.015;
      const width = canvas.width;
      const height = canvas.height;

      ctx.clearRect(0, 0, width, height);

      const currentWorld = worldRef.current;
      const {
        mousePos,
        moonState,
        constellationNodes,
        activeConstellationPreset,
        isReducedMotion,
      } = currentWorld;

      const isBreathing = mousePos.isIdle;

      // 1. Draw Stars
      starsRef.current.forEach((star) => {
        const breathingFactor = isBreathing ? Math.sin(time * 1.5) * 0.2 : 0;
        star.alpha += Math.sin(time * star.twinkleSpeed * 60) * 0.015 + breathingFactor * 0.01;
        if (star.alpha > 1) star.alpha = 1;
        if (star.alpha < 0.2) star.alpha = 0.2;

        const currentRadius = star.baseRadius * (1 + (isBreathing ? 0.2 : 0));
        const parallaxX = isReducedMotion ? star.x : star.x + mousePos.normalizedX * (star.radius * 2);
        const parallaxY = isReducedMotion ? star.y : star.y + mousePos.normalizedY * (star.radius * 2);

        ctx.save();
        ctx.beginPath();
        ctx.arc(parallaxX, parallaxY, currentRadius, 0, Math.PI * 2);
        ctx.fillStyle = star.color;
        ctx.globalAlpha = star.alpha;
        ctx.shadowColor = star.color;
        ctx.shadowBlur = currentRadius * 2;
        ctx.fill();
        ctx.restore();
      });

      // 2. Draw User-Created Stardust Constellation Lines
      if (constellationNodes.length > 0) {
        ctx.save();
        ctx.beginPath();
        constellationNodes.forEach((node, idx) => {
          if (idx === 0) ctx.moveTo(node.x, node.y);
          else ctx.lineTo(node.x, node.y);
        });
        ctx.strokeStyle = "rgba(56, 189, 248, 0.8)";
        ctx.lineWidth = 1.8;
        ctx.shadowColor = "#38BDF8";
        ctx.shadowBlur = 10;
        ctx.stroke();

        constellationNodes.forEach((node) => {
          ctx.beginPath();
          ctx.arc(node.x, node.y, 3.5, 0, Math.PI * 2);
          ctx.fillStyle = "#FFFBEB";
          ctx.shadowBlur = 12;
          ctx.shadowColor = "#FEF08A";
          ctx.fill();
        });
        ctx.restore();
      }

      // 3. Draw Preset Constellations (Heart, 'J')
      if (moonState === "HEART_CONSTELLATION" || activeConstellationPreset === "HEART") {
        ctx.save();
        const centerX = width * 0.5;
        const centerY = height * 0.32;
        const scale = Math.min(width, height) * 0.009;

        const heartPoints: [number, number][] = [];
        for (let t = 0; t < Math.PI * 2; t += 0.2) {
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          heartPoints.push([centerX + hx * scale, centerY + hy * scale]);
        }

        ctx.beginPath();
        heartPoints.forEach(([x, y], idx) => {
          if (idx === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.strokeStyle = "rgba(253, 230, 138, 0.75)";
        ctx.lineWidth = 1.6;
        ctx.setLineDash([4, 4]);
        ctx.shadowColor = "#F59E0B";
        ctx.shadowBlur = 12;
        ctx.stroke();

        heartPoints.forEach(([x, y], idx) => {
          if (idx % 2 === 0) {
            ctx.beginPath();
            ctx.arc(x, y, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = "#FFF";
            ctx.shadowBlur = 14;
            ctx.shadowColor = "#FDE68A";
            ctx.fill();
          }
        });
        ctx.restore();
      }

      // 4. Draw Shooting Stars
      for (let i = shootingStarsRef.current.length - 1; i >= 0; i--) {
        const s = shootingStarsRef.current[i];
        s.x += Math.cos(s.angle) * s.speed;
        s.y += Math.sin(s.angle) * s.speed;
        s.alpha -= 0.012;

        if (s.alpha <= 0 || s.x > width + 50 || s.y > height + 50) {
          shootingStarsRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.beginPath();
        ctx.moveTo(s.x, s.y);
        ctx.lineTo(s.x - Math.cos(s.angle) * s.length, s.y - Math.sin(s.angle) * s.length);
        ctx.strokeStyle = s.color;
        ctx.lineWidth = 2.0;
        ctx.globalAlpha = Math.max(0, s.alpha);
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 12;
        ctx.stroke();
        ctx.restore();
      }

      // 5. Draw Falling Hearts
      for (let i = fallingHeartsRef.current.length - 1; i >= 0; i--) {
        const h = fallingHeartsRef.current[i];
        h.y += h.speed;
        h.x += Math.sin(time * 2 + h.y * 0.02) * 0.8;
        if (h.y > height + 20) {
          fallingHeartsRef.current.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(h.x, h.y);
        ctx.fillStyle = h.color;
        ctx.globalAlpha = h.alpha;
        ctx.shadowColor = h.color;
        ctx.shadowBlur = 8;

        ctx.beginPath();
        const s = h.size * 0.5;
        ctx.moveTo(0, s * 0.3);
        ctx.bezierCurveTo(-s, -s * 0.7, -s * 2, s * 0.3, 0, s * 2);
        ctx.bezierCurveTo(s * 2, s * 0.3, s, -s * 0.7, 0, s * 0.3);
        ctx.fill();
        ctx.restore();
      }

      animIdRef.current = requestAnimationFrame(render);
    };

    render();
    return () => {
      if (animIdRef.current) cancelAnimationFrame(animIdRef.current);
    };
  }, []); // Run once on mount, perfectly stable loop

  // Click on sky to add star node
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    world.addConstellationNode({
      id: Date.now() + Math.random(),
      x,
      y,
    });
    world.triggerSparkle(x, y, accentColor);
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handleCanvasClick}
      className="absolute inset-0 w-full h-full pointer-events-auto z-10 cursor-crosshair"
    />
  );
};
