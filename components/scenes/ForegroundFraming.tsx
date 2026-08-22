"use client";

import React from "react";
import { motion } from "framer-motion";
import { WorldState } from "@/types/world";

interface ForegroundFramingProps {
  world: WorldState;
}

export const ForegroundFraming: React.FC<ForegroundFramingProps> = ({ world }) => {
  const { currentSong, actId } = world;

  return (
    <div className="absolute inset-0 pointer-events-none z-[8] overflow-hidden select-none">
      {/* 1. Volumetric God Ray from Moon / Sun (Layer 5) */}
      <div
        className="absolute top-0 right-[15%] w-[45vw] h-[85vh] pointer-events-none opacity-20 mix-blend-screen transition-opacity duration-1000"
        style={{
          background:
            actId === 5 || actId === 2
              ? "linear-gradient(135deg, rgba(251, 191, 36, 0.4) 0%, rgba(244, 63, 94, 0.15) 35%, transparent 75%)"
              : "linear-gradient(135deg, rgba(253, 230, 138, 0.35) 0%, rgba(56, 189, 248, 0.12) 35%, transparent 75%)",
          transform: "rotate(-15deg) translateY(-10%)",
          filter: "blur(28px)",
        }}
      />

      {/* 2. Low Ground Atmospheric Mist / Fog (Layer 5) */}
      <motion.div
        className="absolute bottom-0 inset-x-0 h-36 pointer-events-none opacity-30 mix-blend-screen"
        style={{
          background: "linear-gradient(to top, rgba(3, 7, 18, 0.8) 0%, rgba(15, 23, 42, 0.3) 50%, transparent 100%)",
        }}
        animate={{
          x: [-20, 20, -20],
          opacity: [0.25, 0.4, 0.25],
        }}
        transition={{
          repeat: Infinity,
          duration: 12,
          ease: "easeInOut",
        }}
      />
    </div>
  );
};
