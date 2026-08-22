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
  { id: 1, x: 10, y: 32, size: 28, duration: 8.5, delay: 0.2, swayAmount: 18, rotationPhase: 3.5 },
  { id: 2, x: 20, y: 52, size: 22, duration: 11.2, delay: 1.8, swayAmount: 14, rotationPhase: 2.2 },
  { id: 3, x: 36, y: 22, size: 34, duration: 12.8, delay: 0.8, swayAmount: 22, rotationPhase: 4.0 },
  { id: 4, x: 50, y: 42, size: 26, duration: 9.8, delay: 2.5, swayAmount: 16, rotationPhase: 1.5 },
  { id: 5, x: 66, y: 18, size: 38, duration: 13.5, delay: 0.4, swayAmount: 24, rotationPhase: 5.0 },
  { id: 6, x: 80, y: 38, size: 30, duration: 10.5, delay: 2.1, swayAmount: 20, rotationPhase: 3.0 },
  { id: 7, x: 92, y: 58, size: 24, duration: 9.0, delay: 3.4, swayAmount: 15, rotationPhase: 2.8 },
  { id: 8, x: 26, y: 68, size: 20, duration: 10.8, delay: 1.2, swayAmount: 12, rotationPhase: 1.8 },
  { id: 9, x: 74, y: 62, size: 22, duration: 12.0, delay: 2.9, swayAmount: 14, rotationPhase: 3.2 },
];

interface FloatingLanternsProps {
  world: WorldState;
}

export const FloatingLanterns: React.FC<FloatingLanternsProps> = ({ world }) => {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const { mousePos, audio, currentSong, isReducedMotion } = world;

  const audioFlicker = audio.smoothedMid * 0.5;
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
              y: isHovered ? -18 : [-10, 14, -10],
              x: isReducedMotion
                ? 0
                : [
                    -lantern.swayAmount + mousePos.normalizedX * 12,
                    lantern.swayAmount + mousePos.normalizedX * 12,
                    -lantern.swayAmount + mousePos.normalizedX * 12,
                  ],
              rotate: isReducedMotion
                ? 0
                : [
                    -lantern.rotationPhase + mousePos.normalizedX * 5,
                    lantern.rotationPhase + mousePos.normalizedX * 5,
                    -lantern.rotationPhase + mousePos.normalizedX * 5,
                  ],
              scale: isHovered ? 1.25 : 1,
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
                duration: lantern.duration * 1.25,
                ease: "easeInOut",
                delay: lantern.delay,
              },
              rotate: {
                repeat: Infinity,
                duration: lantern.duration * 0.85,
                ease: "easeInOut",
                delay: lantern.delay * 0.5,
              },
              scale: { duration: 0.25 },
            }}
          >
            {/* Volumetric Radial Aura */}
            <div
              className="rounded-full absolute -inset-3 pointer-events-none transition-all duration-300"
              style={{
                background:
                  isHovered
                    ? "radial-gradient(circle, rgba(253, 230, 138, 0.75) 0%, rgba(245, 158, 11, 0.3) 60%, transparent 80%)"
                    : "radial-gradient(circle, rgba(251, 191, 36, 0.45) 0%, rgba(217, 119, 6, 0.15) 60%, transparent 80%)",
                filter: `blur(${10 + audioFlicker * 12 + (isHovered ? 10 : 0)}px)`,
                opacity: lanternIntensity,
              }}
            />

            {/* Detailed Arabian Lantern SVG */}
            <svg
              width={lantern.size}
              height={lantern.size * 1.5}
              viewBox="0 0 40 60"
              fill="none"
              className="drop-shadow-[0_0_15px_rgba(251,191,36,0.65)]"
            >
              <defs>
                <linearGradient id={`lanternGrad_${lantern.id}`} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#B45309" stopOpacity="0.85" />
                </linearGradient>
              </defs>

              {/* Hanging Ring & Top Cap */}
              <circle cx="20" cy="5" r="3" stroke="#F59E0B" strokeWidth="1.5" />
              <path d="M 14,9 L 26,9 L 24,14 L 16,14 Z" fill="#D97706" />

              {/* Glowing Glass Body */}
              <path
                d="M 12,14 Q 7,32 14,48 L 26,48 Q 33,32 28,14 Z"
                fill={`url(#lanternGrad_${lantern.id})`}
                opacity={lanternIntensity}
              />

              {/* Inner Flickering Flame */}
              <ellipse
                cx="20"
                cy="31"
                rx="4"
                ry="8"
                fill="#FFFBEB"
                opacity={0.88 + audioFlicker}
                className="animate-pulse"
              />
              <circle cx="20" cy="31" r="2.5" fill="#F59E0B" />

              {/* Filigree Cage Wire */}
              <path d="M 20,14 L 20,48" stroke="#92400E" strokeWidth="1.2" />
              <path d="M 16,14 Q 12,31 17,48" stroke="#92400E" strokeWidth="1" />
              <path d="M 24,14 Q 28,31 23,48" stroke="#92400E" strokeWidth="1" />
              <path d="M 10,31 L 30,31" stroke="#92400E" strokeWidth="1" />

              {/* Bottom Cap & Tassel */}
              <path d="M 14,48 L 26,48 L 22,54 L 18,54 Z" fill="#D97706" />
              <line x1="20" y1="54" x2="20" y2="58" stroke="#F59E0B" strokeWidth="1.5" />
              <circle cx="20" cy="58" r="1.5" fill="#FEF3C7" />
            </svg>
          </motion.div>
        );
      })}
    </div>
  );
};
