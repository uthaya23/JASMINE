"use client";

import React, { useRef, useEffect } from "react";

interface AudioVisualizerProps {
  frequencyData: Uint8Array;
  isPlaying: boolean;
  accentColor?: string;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  frequencyData,
  isPlaying,
  accentColor = "#F59E0B",
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    const barCount = 18;
    const barWidth = 3.5;
    const gap = 3;
    const totalWidth = barCount * barWidth + (barCount - 1) * gap;
    const startX = (width - totalWidth) / 2;

    const dataSlice =
      frequencyData && frequencyData.length > 0
        ? Array.from(frequencyData.slice(0, barCount))
        : Array.from({ length: barCount }, () => 0);

    dataSlice.forEach((val, i) => {
      // If not playing, keep a tiny baseline dot
      const normalized = isPlaying ? val / 255 : 0.08;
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
    });
  }, [frequencyData, isPlaying, accentColor]);

  return (
    <canvas
      ref={canvasRef}
      width={120}
      height={32}
      className="shrink-0 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]"
    />
  );
};
