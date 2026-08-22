"use client";

import React, { useState } from "react";
import { Volume2, Volume1, VolumeX } from "lucide-react";

interface VolumeSliderProps {
  volume: number;
  isMuted: boolean;
  onVolumeChange: (val: number) => void;
  onToggleMute: () => void;
  accentColor?: string;
}

export const VolumeSlider: React.FC<VolumeSliderProps> = ({
  volume,
  isMuted,
  onVolumeChange,
  onToggleMute,
  accentColor = "#F59E0B",
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const displayVolume = isMuted ? 0 : volume;

  const getIcon = () => {
    if (isMuted || volume === 0) return <VolumeX className="w-4 h-4 text-slate-400" />;
    if (volume < 0.5) return <Volume1 className="w-4 h-4 text-amber-200" />;
    return <Volume2 className="w-4 h-4 text-amber-300" />;
  };

  return (
    <div
      className="relative flex items-center gap-2 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button
        onClick={onToggleMute}
        className="p-1.5 rounded-full hover:bg-slate-800/60 text-slate-300 hover:text-amber-200 transition-colors"
        title={isMuted ? "Unmute (M)" : "Mute (M)"}
      >
        {getIcon()}
      </button>

      <div className="w-16 md:w-20 relative flex items-center h-4 cursor-pointer">
        <div className="w-full h-1 rounded-full bg-slate-800 overflow-hidden relative">
          <div
            className="h-full rounded-full transition-all duration-75"
            style={{
              width: `${displayVolume * 100}%`,
              background: accentColor,
            }}
          />
        </div>

        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={displayVolume}
          onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>
    </div>
  );
};
