"use client";

import React from "react";
import Image from "next/image";
import { WorldState } from "@/types/world";

interface LivingWorldBackgroundProps {
  world: WorldState;
}

const BACKGROUNDS = [
  { id: 1, src: "/images/backgrounds/act1_midnight_oasis.jpg" },
  { id: 2, src: "/images/backgrounds/act2_golden_sunset.jpg" },
  { id: 3, src: "/images/backgrounds/act3_celestial_lotus.jpg" },
  { id: 4, src: "/images/backgrounds/act4_monsoon_rain.jpg" },
  { id: 5, src: "/images/backgrounds/act5_sunrise_dawn.jpg" },
];

export const LivingWorldBackground: React.FC<LivingWorldBackgroundProps> = ({ world }) => {
  const { actId } = world;

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-[0] select-none bg-midnight-950">
      {/* 1. All 5 Backgrounds Stably Mounted with Hardware-Accelerated CSS Opacity Crossfade */}
      {BACKGROUNDS.map((bg) => {
        const isActive = bg.id === actId || (actId < 1 && bg.id === 1) || (actId > 5 && bg.id === 5);
        return (
          <div
            key={bg.src}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
              isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            <Image
              src={bg.src}
              alt="Living Agrabah Fairytale World"
              fill
              priority={bg.id === 1}
              className="w-full h-full object-cover object-center"
              sizes="100vw"
            />
            {/* Soft Midnight Vignette Overlay */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-midnight-950/85 via-midnight-950/30 to-midnight-950/40" />
          </div>
        );
      })}

      {/* 2. Soft Ambient Moon / Sunrise Beam */}
      <div
        className="absolute top-0 right-[15%] w-[45vw] h-[65vh] pointer-events-none opacity-25 transition-opacity duration-1000 z-20"
        style={{
          background:
            actId === 5 || actId === 2
              ? "radial-gradient(ellipse at top right, rgba(251, 191, 36, 0.25) 0%, transparent 65%)"
              : "radial-gradient(ellipse at top right, rgba(56, 189, 248, 0.2) 0%, transparent 65%)",
        }}
      />

      {/* 3. Atmospheric Low Ground Mist / Oasis Water Fog */}
      <div className="absolute bottom-0 inset-x-0 h-36 pointer-events-none opacity-40 bg-gradient-to-t from-midnight-950 via-midnight-950/60 to-transparent z-20" />
    </div>
  );
};
