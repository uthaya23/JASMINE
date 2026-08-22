"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { WorldState } from "@/types/world";

interface CharactersProps {
  world: WorldState;
}

export const Characters: React.FC<CharactersProps> = ({ world }) => {
  const { currentSong, mousePos, audio, isReducedMotion } = world;
  const { environmentType, themeColor } = currentSong;

  // Don't show standalone character card during flying carpet scenes or celestial realm
  if (
    environmentType === "carpet-night" ||
    environmentType === "carpet-dawn" ||
    environmentType === "grand-finale" ||
    environmentType === "celestial"
  ) {
    return null;
  }

  const audioBreath = audio.smoothedBass * 10;
  const audioGlow = audio.smoothedMid * 15;

  return (
    <motion.div
      className="absolute bottom-20 md:bottom-24 left-6 md:left-24 z-[7] pointer-events-none select-none"
      animate={{
        x: isReducedMotion ? 0 : mousePos.normalizedX * 14,
        y: isReducedMotion ? 0 : mousePos.normalizedY * 9 - audioBreath,
        scale: mousePos.isIdle ? [1, 1.02, 1] : 1,
      }}
      transition={{
        x: { type: "spring", damping: 35, stiffness: 70 },
        y: { type: "spring", damping: 35, stiffness: 70 },
        scale: { repeat: Infinity, duration: 6, ease: "easeInOut" },
      }}
    >
      <div className="relative group max-w-[320px] md:max-w-[400px] rounded-3xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.85)] border border-amber-400/30 backdrop-blur-md">
        {/* Environmental Atmospheric Vignette Glow */}
        <div
          className="absolute -inset-4 transition-all duration-700 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at center, ${themeColor.glow} 0%, ${themeColor.primary}20 50%, transparent 80%)`,
            filter: `blur(${16 + audioGlow}px)`,
          }}
        />

        {/* Hero Artwork Image with Seamless Atmospheric Blending */}
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src="/images/hero_couple_starlight.jpg"
            alt="Jasmine and her companion beneath the stars"
            width={640}
            height={360}
            className="w-full h-full object-cover transform transition-transform duration-1000 hover:scale-105"
            priority
          />

          {/* Color Grade Mask Matching Current Song Sky */}
          <div
            className="absolute inset-0 transition-colors duration-1000 mix-blend-overlay pointer-events-none opacity-40"
            style={{
              background: `linear-gradient(180deg, ${themeColor.skyTop} 0%, ${themeColor.skyBottom} 100%)`,
            }}
          />

          {/* Starlight Ray Shimmer Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-transparent to-amber-200/10 pointer-events-none" />

          {/* Soft Edge Shadow Mask */}
          <div className="absolute inset-0 shadow-[inset_0_0_30px_rgba(3,7,18,0.8)] pointer-events-none" />
        </div>

        {/* Subtle Poetic Caption Bar */}
        <div className="p-2.5 bg-midnight-950/85 border-t border-amber-400/20 flex items-center justify-between text-xs text-amber-200/90">
          <span className="font-serif italic tracking-wide">“Under the same sky…”</span>
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
        </div>
      </div>
    </motion.div>
  );
};
