"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { WorldState } from "@/types/world";
import { synthEngine } from "@/utils/synthAudio";

interface FlyingCarpetProps {
  world: WorldState;
  isSunrise?: boolean;
}

export const FlyingCarpet: React.FC<FlyingCarpetProps> = ({ world, isSunrise = false }) => {
  const [liftOffset, setLiftOffset] = useState<number>(0);
  const { mousePos, audio, actId, isReducedMotion, currentSong } = world;

  const audioBoost = audio.smoothedBass * 16;
  const isAct5 = actId === 5;

  // Interactive mouse steering with spring dampening
  const steerX = isReducedMotion ? 0 : mousePos.normalizedX * 45;
  const steerY = isReducedMotion ? 0 : mousePos.normalizedY * 30;
  const steerTilt = isReducedMotion ? 0 : mousePos.normalizedX * 6;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    synthEngine.playSparkle();
    world.triggerWorldEvent("GENIE_CLICK", e.clientX, e.clientY);
    setLiftOffset(-40);
    setTimeout(() => setLiftOffset(0), 1400);
  };

  return (
    <motion.div
      className="absolute z-[7] select-none pointer-events-auto cursor-pointer"
      onClick={handleClick}
      title="Aladdin & Jasmine on Flying Carpet · Move mouse to steer, click for magic lift ✨"
      style={{
        right: isSunrise || isAct5 ? "12%" : "16%",
        bottom: isSunrise || isAct5 ? "28%" : "20%",
        width: "min(520px, 90vw)",
      }}
      animate={{
        y: [-12 - audioBoost + liftOffset + steerY, 14 + liftOffset + steerY, -12 - audioBoost + liftOffset + steerY],
        x: [steerX - 10, steerX + 10, steerX - 10],
        rotate: [-1.8 + steerTilt, 2.2 + steerTilt, -1.8 + steerTilt],
      }}
      transition={{
        y: {
          repeat: Infinity,
          duration: 5.5,
          ease: "easeInOut",
        },
        x: {
          repeat: Infinity,
          duration: 7,
          ease: "easeInOut",
        },
        rotate: {
          type: "spring",
          damping: 20,
          stiffness: 80,
        },
      }}
    >
      {/* Radiant Stardust Wake Aura */}
      <div
        className="absolute -inset-8 rounded-full pointer-events-none transition-all duration-500"
        style={{
          background:
            isSunrise || isAct5
              ? "radial-gradient(ellipse at center, rgba(251, 191, 36, 0.55) 0%, rgba(244, 63, 94, 0.25) 50%, transparent 80%)"
              : "radial-gradient(ellipse at center, rgba(168, 85, 247, 0.5) 0%, rgba(56, 189, 248, 0.35) 50%, transparent 80%)",
          filter: "blur(26px)",
        }}
      />

      {/* Feathered Organic Artwork Mask (NO hard rectangular box) */}
      <div
        className="relative w-full aspect-[16/9] overflow-hidden"
        style={{
          maskImage:
            "radial-gradient(ellipse 80% 75% at 50% 50%, black 45%, rgba(0,0,0,0.85) 70%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 75% at 50% 50%, black 45%, rgba(0,0,0,0.85) 70%, transparent 100%)",
        }}
      >
        <Image
          src={isSunrise || isAct5 ? "/images/sunrise_finale_flight.jpg" : "/images/flying_carpet_twilight.jpg"}
          alt="Aladdin and Jasmine riding the magical Flying Carpet"
          width={720}
          height={405}
          className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-105"
          priority
        />

        {/* Shimmer Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/70 via-transparent to-amber-200/15 pointer-events-none" />
      </div>

      {/* Floating Stardust Ribbon Badge */}
      <div className="absolute top-2 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-midnight-950/90 border border-amber-300/40 text-amber-200 text-xs shadow-lg backdrop-blur-md">
        <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
        <span className="font-serif">
          {isAct5 ? "Ascending toward the dawn 🌅" : "Steerable Flying Carpet ✨"}
        </span>
      </div>
    </motion.div>
  );
};
