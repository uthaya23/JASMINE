"use client";

import React from "react";
import { WorldState } from "@/types/world";

interface ForegroundFramingProps {
  world: WorldState;
}

export const ForegroundFraming: React.FC<ForegroundFramingProps> = ({ world }) => {
  const { actId } = world;

  return (
    <div className="absolute inset-0 pointer-events-none z-[8] overflow-hidden select-none">
      {/* 1. Volumetric Ambient Moon / Sun Glow */}
      <div
        className="absolute top-0 right-[15%] w-[45vw] h-[65vh] pointer-events-none opacity-25 transition-opacity duration-1000"
        style={{
          background:
            actId === 5 || actId === 2
              ? "radial-gradient(ellipse at top right, rgba(251, 191, 36, 0.3) 0%, transparent 60%)"
              : "radial-gradient(ellipse at top right, rgba(56, 189, 248, 0.2) 0%, transparent 60%)",
        }}
      />

      {/* 2. Low Ground Atmospheric Mist / Vignette */}
      <div
        className="absolute bottom-0 inset-x-0 h-28 pointer-events-none opacity-40 bg-gradient-to-t from-midnight-950 via-midnight-950/40 to-transparent"
      />
    </div>
  );
};
