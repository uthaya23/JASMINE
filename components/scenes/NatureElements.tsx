"use client";

import React from "react";
import { motion } from "framer-motion";
import { WorldState } from "@/types/world";
import { useGlobalWind } from "@/hooks/useGlobalWind";

interface NatureElementsProps {
  world: WorldState;
}

export const NatureElements: React.FC<NatureElementsProps> = ({ world }) => {
  const { currentSong, audio, mousePos, isReducedMotion, actId } = world;
  const { environmentType, themeColor } = currentSong;
  const wind = useGlobalWind(currentSong.weather);

  const audioWaterShimmer = audio.smoothedHigh * 0.4;
  const audioBass = audio.smoothedBass * 8;

  // Parallax offsets
  const duneX = isReducedMotion ? 0 : mousePos.normalizedX * -12;
  const cloudsX = isReducedMotion ? 0 : mousePos.normalizedX * -6;

  // Harmonic wind ripple
  const waterRipple = Math.sin(wind.phase * 2.5) * 4 * wind.speed;

  return (
    <div className="absolute inset-0 pointer-events-none z-[4] overflow-hidden select-none">
      {/* ========================================================================= */}
      {/* 1. SLOW DRIFTING ETHEREAL CLOUDS (Layer 2)                                 */}
      {/* ========================================================================= */}
      <motion.div
        className="absolute top-10 md:top-20 inset-x-0 h-44 pointer-events-none opacity-25"
        animate={{
          x: [-80 + cloudsX, 120 + cloudsX, -80 + cloudsX],
        }}
        transition={{
          repeat: Infinity,
          duration: 35,
          ease: "linear",
        }}
      >
        <svg viewBox="0 0 1440 200" fill="none" className="w-full h-full object-cover">
          <ellipse cx="280" cy="80" rx="220" ry="45" fill="rgba(148, 163, 184, 0.35)" filter="blur(24px)" />
          <ellipse cx="680" cy="110" rx="260" ry="55" fill="rgba(148, 163, 184, 0.28)" filter="blur(28px)" />
          <ellipse cx="1120" cy="70" rx="240" ry="50" fill="rgba(148, 163, 184, 0.35)" filter="blur(26px)" />
        </svg>
      </motion.div>

      {/* ========================================================================= */}
      {/* 2. DISTANT DESERT DUNES & MOUNTAIN RIDGES (Layer 1)                       */}
      {/* ========================================================================= */}
      {environmentType !== "carpet-night" &&
        environmentType !== "carpet-dawn" &&
        environmentType !== "grand-finale" &&
        environmentType !== "celestial" && (
          <motion.div
            className="absolute bottom-0 inset-x-0 h-[48vh] pointer-events-none"
            animate={{ x: duneX }}
            transition={{ type: "spring", damping: 40, stiffness: 60 }}
          >
            <svg
              viewBox="0 0 1440 450"
              preserveAspectRatio="none"
              className="w-full h-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                {/* Far Dunes Gradient */}
                <linearGradient id="farDuneGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#081024" stopOpacity="0.9" />
                  <stop offset="100%" stopColor="#030712" stopOpacity="1" />
                </linearGradient>

                {/* Near Dunes Gradient */}
                <linearGradient id="nearDuneGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#0B1530" stopOpacity="0.95" />
                  <stop offset="100%" stopColor="#020612" stopOpacity="1" />
                </linearGradient>

                {/* Oasis Water Lagoon Gradient */}
                <linearGradient id="oasisWaterGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0284C7" stopOpacity="0.2" />
                  <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#0284C7" stopOpacity="0.2" />
                </linearGradient>
              </defs>

              {/* Far Distant Mountain Ridges */}
              <path
                d="M 0,260 Q 320,180 640,240 Q 960,190 1440,270 L 1440,450 L 0,450 Z"
                fill="url(#farDuneGrad)"
                opacity="0.8"
              />

              {/* Mid Dunes with Soft Curves */}
              <path
                d="M 0,310 Q 380,240 760,330 Q 1140,270 1440,340 L 1440,450 L 0,450 Z"
                fill="url(#nearDuneGrad)"
              />

              {/* ========================================================================= */}
              {/* 3. REFLECTING OASIS WATER LAGOON WITH MOONLIGHT SHIMMER (Layer 1 & 3)     */}
              {/* ========================================================================= */}
              <g>
                {/* Oasis Body */}
                <ellipse
                  cx="540"
                  cy="400"
                  rx="340"
                  ry="45"
                  fill="url(#oasisWaterGrad)"
                  opacity={0.75 + audioWaterShimmer}
                />

                {/* Moonlight Water Reflection Beams & Ripples */}
                <ellipse
                  cx="540"
                  cy="398"
                  rx="180"
                  ry="18"
                  fill="#FEF08A"
                  opacity={0.35 + audioWaterShimmer * 0.5}
                  filter="blur(6px)"
                />

                {/* Animated Ripple Waves */}
                <path
                  d={`M 420,395 Q ${540 + waterRipple},390 660,395 Q ${540 - waterRipple},400 420,395 Z`}
                  fill="#E0F2FE"
                  opacity="0.4"
                />
                <path
                  d={`M 460,405 Q ${540 - waterRipple},401 620,405 Q ${540 + waterRipple},409 460,405 Z`}
                  fill="#E0F2FE"
                  opacity="0.3"
                />
              </g>

              {/* Distant Palm Silhouettes along the Oasis Shore */}
              <g opacity="0.85" fill="#020612">
                {/* Palm 1 */}
                <path d="M 240,360 Q 242,300 248,250 L 252,250 Q 248,300 246,360 Z" />
                <path d="M 250,250 Q 275,235 295,255 Q 270,250 250,250 Z" />
                <path d="M 250,250 Q 225,235 205,255 Q 230,250 250,250 Z" />
                <path d="M 250,250 Q 250,220 255,215 Q 252,235 250,250 Z" />

                {/* Palm 2 */}
                <path d="M 290,370 Q 294,315 300,270 L 303,270 Q 298,315 295,370 Z" />
                <path d="M 301,270 Q 325,255 340,275 Q 320,270 301,270 Z" />
                <path d="M 301,270 Q 275,255 260,275 Q 280,270 301,270 Z" />
              </g>
            </svg>
          </motion.div>
        )}
    </div>
  );
};
