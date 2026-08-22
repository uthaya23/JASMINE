"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { WorldState } from "@/types/world";

interface LivingWorldBackgroundProps {
  world: WorldState;
}

export const LivingWorldBackground: React.FC<LivingWorldBackgroundProps> = ({ world }) => {
  const { currentSong, actId, mousePos, isReducedMotion, audio } = world;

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

  // Subtle Parallax & Audio Depth
  const bgX = isReducedMotion ? 0 : mousePos.normalizedX * -12;
  const bgY = isReducedMotion ? 0 : mousePos.normalizedY * -7;
  const audioGlow = audio.smoothedMid * 0.2;

  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden z-[0] select-none">
      {/* 1. Dynamic Cinema Masterpiece Background Artwork with Smooth Crossfade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={bgImage}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{
            opacity: 1,
            scale: 1,
            x: bgX,
            y: bgY,
          }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{
            opacity: { duration: 1.6, ease: "easeInOut" },
            scale: { duration: 2.0, ease: "easeOut" },
            x: { type: "spring", damping: 40, stiffness: 60 },
            y: { type: "spring", damping: 40, stiffness: 60 },
          }}
          className="absolute -inset-[2%] w-[104%] h-[104%]"
        >
          {/* Background Image with Cinematic Ken Burns Slow Pan */}
          <motion.div
            className="w-full h-full relative"
            animate={
              isReducedMotion
                ? {}
                : {
                    scale: [1, 1.03, 1],
                    x: [0, -6, 0],
                    y: [0, -3, 0],
                  }
            }
            transition={{
              repeat: Infinity,
              duration: 26,
              ease: "easeInOut",
            }}
          >
            <Image
              src={bgImage}
              alt="Living Agrabah Fairytale World"
              fill
              priority
              className="w-full h-full object-cover object-center"
              sizes="100vw"
            />
          </motion.div>

          {/* Color Grading Filter Overlay matching current Song Theme */}
          <div
            className="absolute inset-0 pointer-events-none transition-colors duration-1000 mix-blend-color"
            style={{
              backgroundColor: currentSong.themeColor.skyTop,
              opacity: 0.1 + audioGlow,
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* 2. Volumetric Moonlight Beam / Sunrise God Rays (Layer 5) */}
      <div
        className="absolute top-0 right-[20%] w-[50vw] h-[85vh] pointer-events-none opacity-25 mix-blend-screen transition-opacity duration-1000"
        style={{
          background:
            actId === 5 || actId === 2
              ? "linear-gradient(135deg, rgba(251, 191, 36, 0.4) 0%, rgba(244, 63, 94, 0.15) 40%, transparent 75%)"
              : "linear-gradient(135deg, rgba(253, 230, 138, 0.35) 0%, rgba(56, 189, 248, 0.15) 40%, transparent 75%)",
          transform: "rotate(-12deg) translateY(-8%)",
          filter: "blur(24px)",
        }}
      />

      {/* 3. Atmospheric Low Ground Mist / Oasis Water Fog */}
      <motion.div
        className="absolute bottom-0 inset-x-0 h-44 pointer-events-none opacity-25 mix-blend-screen"
        style={{
          background: "linear-gradient(to top, rgba(3, 7, 18, 0.8) 0%, rgba(15, 23, 42, 0.25) 55%, transparent 100%)",
        }}
        animate={{
          x: [-15, 15, -15],
          opacity: [0.2, 0.35, 0.2],
        }}
        transition={{
          repeat: Infinity,
          duration: 14,
          ease: "easeInOut",
        }}
      />
    </div>
  );
};
