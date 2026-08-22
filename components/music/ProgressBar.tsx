"use client";

import React from "react";

interface ProgressBarProps {
  currentTime: number;
  duration: number;
  onSeek: (time: number) => void;
  accentColor?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  currentTime,
  duration,
  onSeek,
  accentColor = "#F59E0B",
}) => {
  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return "0:00";
    const minutes = Math.floor(secs / 60);
    const remaining = Math.floor(secs % 60);
    return `${minutes}:${remaining.toString().padStart(2, "0")}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSeek(parseFloat(e.target.value));
  };

  return (
    <div className="flex items-center gap-2.5 w-full text-xs font-mono text-slate-300 select-none">
      <span className="w-9 text-right shrink-0">{formatTime(currentTime)}</span>

      <div className="relative flex-1 flex items-center group h-6 cursor-pointer">
        {/* Track Background */}
        <div className="w-full h-1.5 rounded-full bg-slate-800/80 overflow-hidden relative border border-slate-700/40">
          <div
            className="h-full rounded-full transition-all duration-100"
            style={{
              width: `${Math.min(100, Math.max(0, progressPercent))}%`,
              background: `linear-gradient(90deg, #FDE68A 0%, ${accentColor} 100%)`,
              boxShadow: `0 0 10px ${accentColor}`,
            }}
          />
        </div>

        {/* Range Input Overlay */}
        <input
          type="range"
          min={0}
          max={duration || 100}
          step={0.1}
          value={currentTime}
          onChange={handleSliderChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />

        {/* Thumb Dot on Hover */}
        <div
          className="absolute w-3.5 h-3.5 rounded-full bg-amber-200 border-2 border-midnight-950 shadow-[0_0_8px_#F59E0B] pointer-events-none transition-transform group-hover:scale-125"
          style={{
            left: `calc(${Math.min(100, Math.max(0, progressPercent))}% - 7px)`,
          }}
        />
      </div>

      <span className="w-9 text-left shrink-0">{formatTime(duration)}</span>
    </div>
  );
};
