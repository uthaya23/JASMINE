"use client";

import React, { useRef, useEffect } from "react";

interface AudioVisualizerProps {
  frequencyData?: Uint8Array;
  isPlaying: boolean;
  accentColor?: string;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  isPlaying,
  accentColor = "#F59E0B",
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let time = 0;

    const width = canvas.width;
    const height = canvas.height;
    const barCount = 16;
    const barWidth = 3.5;
    const gap = 3;
    const totalWidth = barCount * barWidth + (barCount - 1) * gap;
    const startX = (width - totalWidth) / 2;

    const render = () => {
      time += 0.08;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < barCount; i++) {
        let normalized = 0.1;
        if (isPlaying) {
          // Dynamic wave pattern based on audio beat simulation
          const wave1 = Math.sin(time * 2 + i * 0.45) * 0.4 + 0.5;
          const wave2 = Math.cos(time * 1.5 + i * 0.7) * 0.3 + 0.3;
          normalized = Math.min(1, Math.max(0.12, (wave1 + wave2) * 0.65));
        }

        const barHeight = Math.max(3, normalized * height * 0.9);
        const x = startX + i * (barWidth + gap);
        const y = height - barHeight;

        const grad = ctx.createLinearGradient(x, y, x, height);
        grad.addColorStop(0, "#FEF08A");
        grad.addColorStop(0.5, accentColor);
        grad.addColorStop(1, "rgba(245, 158, 11, 0.4)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, [2, 2, 0, 0]);
        ctx.fill();
      }

      if (isPlaying) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [isPlaying, accentColor]);

  return (
    <canvas
      ref={canvasRef}
      width={120}
      height={32}
      className="shrink-0 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]"
    />
  );
};
