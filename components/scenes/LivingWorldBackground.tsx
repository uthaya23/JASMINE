"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { WorldState } from "@/types/world";

interface LivingWorldBackgroundProps {
  world: WorldState;
}

export const LivingWorldBackground: React.FC<LivingWorldBackgroundProps> = ({ world }) => {
  const { currentSong, actId, mousePos, isReducedMotion } = world;

  // Cinematic 5-Layer Living Background Environments across all 5 Acts
  const getActBackground = () => {
    switch (actId) {
      case 2:
        return "/images/backgrounds/act2_golden_sunset.jpg";
      case 3:
        return "/images/backgrounds/act3_celestial_lotus.jpg";
      case 4:
        return "/images/backgrounds/act4_monsoon_rain.jpg";
      case 5:
        return "/images/backgrounds/act5_sunrise_dawn.jpg";
      case 1:
      default:
        return "/images/backgrounds/act1_midnight_oasis.jpg";
    }
  };

  const bgImage = getActBackground();
  const bgX = isReducedMotion ? 0 : mousePos.normalizedX * -8;
  const bgY = isReducedMotion ? 0 : mousePos.normalizedY * -5;

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-[0] select-none bg-midnight-950">
      {/* 1. Dynamic Cinema Masterpiece Background Artwork with Smooth Crossfade */}
      <AnimatePresence initial={false}>
        <motion.div
          key={bgImage}
          initial={{ opacity: 0 }}
          animate={{
            opacity: 1,
            x: bgX,
            y: bgY,
          }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 1.2, ease: "easeInOut" },
            x: { duration: 0.4, ease: "easeOut" },
            y: { duration: 0.4, ease: "easeOut" },
          }}
          className="absolute -inset-[2%] w-[104%] h-[104%]"
        >
          {/* Background Image with Cinematic Ken Burns Slow Pan */}
          <div className="w-full h-full relative">
            <Image
              src={bgImage}
              alt="Living Agrabah Fairytale World"
              fill
              priority
              className="w-full h-full object-cover object-center"
              sizes="100vw"
            />
          </div>

          {/* Soft Midnight Vignette Overlay */}
          <div
            className="absolute inset-0 pointer-events-none bg-gradient-to-t from-midnight-950/85 via-midnight-950/30 to-midnight-950/40"
          />
        </motion.div>
      </AnimatePresence>

      {/* 2. Soft Ambient Moon / Sunrise Beam */}
      <div
        className="absolute top-0 right-[15%] w-[45vw] h-[65vh] pointer-events-none opacity-30 transition-opacity duration-1000"
        style={{
          background:
            actId === 5 || actId === 2
              ? "radial-gradient(ellipse at top right, rgba(251, 191, 36, 0.25) 0%, transparent 65%)"
              : "radial-gradient(ellipse at top right, rgba(56, 189, 248, 0.2) 0%, transparent 65%)",
        }}
      />

      {/* 3. Atmospheric Low Ground Mist / Oasis Water Fog */}
      <div
        className="absolute bottom-0 inset-x-0 h-36 pointer-events-none opacity-40 bg-gradient-to-t from-midnight-950 via-midnight-950/60 to-transparent"
      />
    </div>
  );
};
