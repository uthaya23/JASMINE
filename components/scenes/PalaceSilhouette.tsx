"use client";

import React from "react";
import { motion } from "framer-motion";
import { WorldState } from "@/types/world";
import { useGlobalWind } from "@/hooks/useGlobalWind";

interface PalaceSilhouetteProps {
  world: WorldState;
}

export const PalaceSilhouette: React.FC<PalaceSilhouetteProps> = ({ world }) => {
  const { currentSong, audio } = world;
  const { themeColor } = currentSong;
  const wind = useGlobalWind(currentSong.weather);

  const audioFlicker = audio.smoothedMid * 0.4;
  const audioBassThrob = audio.smoothedBass * 10;

  // Curtain sway driven by wind
  const curtainSway = Math.sin(wind.phase * 2.2) * 6 * wind.speed;

  return (
    <div className="absolute inset-0 pointer-events-none z-[3] overflow-hidden select-none">
      <svg
        viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMax slice"
        className="w-full h-full object-cover"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Palace Horizon Gradient */}
          <linearGradient id="palaceBaseGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0B1329" stopOpacity="0.95" />
            <stop offset="60%" stopColor="#050B1A" stopOpacity="0.98" />
            <stop offset="100%" stopColor="#020612" stopOpacity="1" />
          </linearGradient>

          {/* Candlelight Window Glow */}
          <radialGradient id="windowGlowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="1" />
            <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#B45309" stopOpacity="0.3" />
          </radialGradient>

          {/* Torch Flame Gradient */}
          <linearGradient id="torchFlameGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="60%" stopColor="#FEF08A" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>

        {/* ========================================================================= */}
        {/* 1. DISTANT PALACE SILHOUETTE (Domes, Minarets, Arches)                    */}
        {/* ========================================================================= */}
        <g opacity="0.92">
          {/* Base Palace Walls */}
          <path
            d="M 0,600 L 0,420 L 140,420 L 140,360 L 180,310 Q 200,270 220,310 L 260,360 L 260,430 L 420,430 L 420,340 Q 480,260 540,340 L 540,410 L 680,410 L 680,290 Q 720,180 760,290 L 760,410 L 900,410 L 900,340 Q 960,260 1020,340 L 1020,430 L 1180,430 L 1180,360 Q 1220,310 1260,360 L 1260,420 L 1440,420 L 1440,600 Z"
            fill="url(#palaceBaseGrad)"
          />

          {/* High Minarets */}
          {/* Minaret 1 (Far Left) */}
          <path d="M 90,440 L 90,260 L 80,260 L 80,250 L 100,210 L 120,250 L 120,260 L 110,260 L 110,440 Z" fill="#070E20" />
          <circle cx="100" cy="205" r="2.5" fill="#F59E0B" />

          {/* Minaret 2 (Far Right) */}
          <path d="M 1330,440 L 1330,260 L 1320,260 L 1320,250 L 1340,210 L 1360,250 L 1360,260 L 1350,260 L 1350,440 Z" fill="#070E20" />
          <circle cx="1340" cy="205" r="2.5" fill="#F59E0B" />

          {/* Minaret 3 (Mid-Right) */}
          <path d="M 1100,440 L 1100,280 L 1092,280 L 1108,240 L 1124,280 L 1116,280 L 1116,440 Z" fill="#070E20" />

          {/* Grand Central Dome Crescent Spire */}
          <line x1="720" y1="180" x2="720" y2="155" stroke="#F59E0B" strokeWidth="2" />
          <path d="M 716,155 A 4 4 0 1 1 724 155 A 3 3 0 1 0 716 155 Z" fill="#FEF08A" />
        </g>

        {/* ========================================================================= */}
        {/* 2. LIVING FLICKERING CANDLELIT WINDOWS                                    */}
        {/* ========================================================================= */}
        <g>
          {/* Window 1 (Central Grand Arch) */}
          <path d="M 705,370 Q 720,345 735,370 L 735,400 L 705,400 Z" fill="url(#windowGlowGrad)" opacity={0.85 + audioFlicker} />
          {/* Window 2 (Left Dome) */}
          <path d="M 465,375 Q 480,355 495,375 L 495,395 L 465,395 Z" fill="url(#windowGlowGrad)" opacity={0.7 + audioFlicker * 0.8} />
          {/* Window 3 (Right Dome) */}
          <path d="M 945,375 Q 960,355 975,375 L 975,395 L 945,395 Z" fill="url(#windowGlowGrad)" opacity={0.75 + audioFlicker * 0.6} />
          {/* Window 4 (Far Left) */}
          <path d="M 210,340 Q 220,325 230,340 L 230,355 L 210,355 Z" fill="url(#windowGlowGrad)" opacity={0.65 + audioFlicker} />
          {/* Window 5 (Far Right) */}
          <path d="M 1210,340 Q 1220,325 1230,340 L 1230,355 L 1210,355 Z" fill="url(#windowGlowGrad)" opacity={0.65 + audioFlicker} />
        </g>

        {/* ========================================================================= */}
        {/* 3. SWAYING SHEER CURTAINS IN GRAND ARCHWAYS                              */}
        {/* ========================================================================= */}
        <g opacity="0.65">
          <path
            d={`M 705,370 Q ${710 + curtainSway},385 ${708 + curtainSway * 1.5},400 L 712,400 Q 714,385 710,370 Z`}
            fill="#FEF08A"
          />
          <path
            d={`M 735,370 Q ${730 + curtainSway},385 ${732 + curtainSway * 1.5},400 L 728,400 Q 726,385 730,370 Z`}
            fill="#FEF08A"
          />
        </g>

        {/* ========================================================================= */}
        {/* 4. BURNING BALCONY TORCH FLAMES                                           */}
        {/* ========================================================================= */}
        <g>
          {/* Torch 1 (Left Balcony) */}
          <rect x="676" y="395" width="4" height="15" fill="#78350F" />
          <ellipse cx="678" cy="392" rx="4" ry="7" fill="url(#torchFlameGrad)" className="animate-pulse" />
          <circle cx="678" cy="392" r="10" fill="#F59E0B" opacity="0.25" className="animate-ping" />

          {/* Torch 2 (Right Balcony) */}
          <rect x="760" y="395" width="4" height="15" fill="#78350F" />
          <ellipse cx="762" cy="392" rx="4" ry="7" fill="url(#torchFlameGrad)" className="animate-pulse" />
          <circle cx="762" cy="392" r="10" fill="#F59E0B" opacity="0.25" className="animate-ping" />
        </g>

        {/* ========================================================================= */}
        {/* 5. PATROLLING GUARD & ROOFTOP CAT SILHOUETTES                             */}
        {/* ========================================================================= */}
        <g opacity="0.85">
          {/* Patrolling Guard Silhouette on Left Wall */}
          <g transform="translate(320, 405)">
            <ellipse cx="6" cy="6" rx="3" ry="3.5" fill="#030712" />
            <path d="M 3,10 L 9,10 L 10,25 L 2,25 Z" fill="#030712" />
            {/* Guard Spear */}
            <line x1="12" y1="2" x2="12" y2="28" stroke="#F59E0B" strokeWidth="0.9" />
          </g>

          {/* Rooftop Cat Silhouette on Right Balcony */}
          <g transform="translate(1015, 330)">
            <ellipse cx="6" cy="8" rx="4" ry="3" fill="#030712" />
            <circle cx="9" cy="6" r="2.5" fill="#030712" />
            {/* Cat Ears */}
            <path d="M 8,4 L 10,2 L 10,4 Z" fill="#030712" />
            {/* Curled Cat Tail */}
            <path d="M 2,8 Q -2,6 0,2" stroke="#030712" strokeWidth="1" fill="none" />
          </g>
        </g>
      </svg>
    </div>
  );
};
