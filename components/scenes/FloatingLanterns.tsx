"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { WorldState } from "@/types/world";
import { synthEngine } from "@/utils/synthAudio";

interface Lantern {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  swayAmount: number;
  rotationPhase: number;
}

const LANTERNS: Lantern[] = [
  { id: 1, x: 12, y: 32, size: 26, duration: 8.5, delay: 0.2, swayAmount: 14, rotationPhase: 3.0 },
  { id: 2, x: 22, y: 52, size: 20, duration: 11.2, delay: 1.8, swayAmount: 10, rotationPhase: 2.0 },
  { id: 3, x: 36, y: 22, size: 30, duration: 12.8, delay: 0.8, swayAmount: 16, rotationPhase: 3.5 },
  { id: 4, x: 50, y: 42, size: 24, duration: 9.8, delay: 2.5, swayAmount: 12, rotationPhase: 1.5 },
  { id: 5, x: 66, y: 18, size: 32, duration: 13.5, delay: 0.4, swayAmount: 18, rotationPhase: 4.0 },
  { id: 6, x: 80, y: 38, size: 28, duration: 10.5, delay: 2.1, swayAmount: 14, rotationPhase: 2.5 },
  { id: 7, x: 90, y: 58, size: 22, duration: 9.0, delay: 3.4, swayAmount: 10, rotationPhase: 2.0 },
];

interface FloatingLanternsProps {
  world: WorldState;
}

export const FloatingLanterns: React.FC<FloatingLanternsProps> = ({ world }) => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const { currentSong } = world;
  const lanternIntensity = currentSong.lanternIntensity || 0.7;

  const handleLanternClick = (e: React.MouseEvent, lantern: Lantern) => {
    e.stopPropagation();
    synthEngine.playSparkle();
    world.triggerWorldEvent("LANTERN_CLICK", e.clientX, e.clientY);
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-[6] overflow-hidden">
      {LANTERNS.map((lantern) => {
        const isHovered = hoveredId === lantern.id;

        return (
          <motion.div
            key={lantern.id}
            className="absolute pointer-events-auto cursor-pointer group select-none"
            style={{
              left: `${lantern.x}%`,
              top: `${lantern.y}%`,
            }}
            onMouseEnter={() => setHoveredId(lantern.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={(e) => handleLanternClick(e, lantern)}
            title="Click lantern to release fireflies ✨"
            animate={{
              y: isHovered ? -14 : [-8, 10, -8],
              x: [-lantern.swayAmount, lantern.swayAmount, -lantern.swayAmount],
              rotate: [-lantern.rotationPhase, lantern.rotationPhase, -lantern.rotationPhase],
              scale: isHovered ? 1.2 : 1,
            }}
            transition={{
              y: {
                repeat: isHovered ? 0 : Infinity,
                duration: lantern.duration,
                ease: "easeInOut",
                delay: lantern.delay,
              },
              x: {
                repeat: Infinity,
                duration: lantern.duration * 1.2,
                ease: "easeInOut",
                delay: lantern.delay,
              },
              rotate: {
                repeat: Infinity,
                duration: lantern.duration * 0.9,
                ease: "easeInOut",
                delay: lantern.delay * 0.5,
              },
            }}
          >
            {/* Ambient Lantern Glow Halo */}
            <div
              className="absolute -inset-2 rounded-full opacity-60 pointer-events-none transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background: "radial-gradient(circle, rgba(251, 191, 36, 0.6) 0%, rgba(245, 158, 11, 0.25) 45%, transparent 70%)",
                filter: "blur(6px)",
              }}
            />

            {/* SVG Ornate Moroccan / Agrabah Sky Lantern */}
            <svg
              width={lantern.size}
              height={lantern.size * 1.4}
              viewBox="0 0 36 50"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="relative z-10 drop-shadow-[0_4px_12px_rgba(245,158,11,0.7)] transform transition-transform group-hover:scale-110"
            >
              {/* Lantern Top Cap & Ring */}
              <circle cx="18" cy="4" r="2.5" stroke="#FDE68A" strokeWidth="1.2" />
              <path d="M 14,6 L 22,6 L 20,10 L 16,10 Z" fill="#D97706" />

              {/* Lantern Glass Body */}
              <path
                d="M 12,10 L 24,10 L 27,24 L 23,38 L 13,38 L 9,24 Z"
                fill="url(#lanternGlassGrad)"
                stroke="#FDE68A"
                strokeWidth="1.2"
                opacity={lanternIntensity}
              />

              {/* Internal Candle Flame */}
              <circle cx="18" cy="24" r="3.5" fill="#FFFBEB" className="animate-pulse" />
              <path d="M 18,17 Q 15,22 18,25 Q 21,22 18,17 Z" fill="#F59E0B" />

              {/* Bottom Tassel / Drop */}
              <line x1="18" y1="38" x2="18" y2="46" stroke="#FDE68A" strokeWidth="1.5" />
              <circle cx="18" cy="47" r="2" fill="#F59E0B" />

              {/* Gradients */}
              <defs>
                <radialGradient id="lanternGlassGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFFBEB" stopOpacity="0.95" />
                  <stop offset="40%" stopColor="#FDE68A" stopOpacity="0.9" />
                  <stop offset="80%" stopColor="#F59E0B" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#B45309" stopOpacity="0.85" />
                </radialGradient>
              </defs>
            </svg>
          </motion.div>
        );
      })}
    </div>
  );
};
