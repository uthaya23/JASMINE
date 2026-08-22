"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { WorldState } from "@/types/world";
import { useGlobalWind } from "@/hooks/useGlobalWind";
import { Heart } from "lucide-react";

interface LivingCharactersProps {
  world: WorldState;
}

export const LivingCharacters: React.FC<LivingCharactersProps> = ({ world }) => {
  const { currentSong, audio, mousePos, isReducedMotion } = world;
  const { themeColor, id: songId } = currentSong;
  const wind = useGlobalWind(currentSong.weather);

  const [showLoveDialogue, setShowLoveDialogue] = useState<string | null>(null);

  // Audio Modulation
  const breathBass = audio.smoothedBass * 6;
  const windOffset = Math.sin(wind.phase * 2.8) * 6 * wind.speed;

  // Determine character cutout based on curated 10-Song Progression
  const getCharacterCutout = () => {
    // Song 8 ("Gerua" - Cinematic Magic Carpet Flight across the sky)
    if (songId === 8) {
      return {
        src: "/images/characters/carpet_couple_flight_cutout.png",
        alt: "Prince Ali and Princess Jasmine soaring together on the Flying Magic Carpet",
        aspect: "aspect-square",
        width: 540,
        height: 540,
        positionClass: "bottom-16 md:bottom-24 right-2 md:right-16",
        isCarpet: true,
        sizeClass: "w-64 md:w-[420px]",
      };
    }

    // Songs 5, 6, 7, 9, 10 (Admiration, Beauty & Deep Affection - download.jpg)
    // Anchored at bottom-0 so their shoulders sit naturally against the frame
    if (songId >= 5) {
      return {
        src: "/images/characters/jasmine_head_shoulder_cutout.png",
        alt: "Jasmine resting her head tenderly on Prince Ali's shoulder beneath the moon",
        aspect: "aspect-square",
        width: 560,
        height: 560,
        positionClass: "bottom-0 right-0 md:right-12",
        isCarpet: false,
        sizeClass: "w-64 md:w-[460px]",
      };
    }

    // Song 3 & 4 (Act 2 - "Humsafar" & "Hawayein" - Getting to know you)
    if (songId === 3 || songId === 4) {
      return {
        src: "/images/characters/act2_prince_ali_jasmine_cutout.png",
        alt: "Prince Ali and Princess Jasmine gazing together from the palace terrace",
        aspect: "aspect-square",
        width: 500,
        height: 500,
        positionClass: "bottom-4 md:bottom-8 right-2 md:right-12",
        isCarpet: false,
        sizeClass: "w-60 md:w-80",
      };
    }

    // Default / Song 1 & 2 ("Pehli Dafa" & "Tere Sang Yaara" - First Notice & Presence)
    return {
      src: "/images/characters/aladdin_jasmine_cutout.png",
      alt: "Aladdin on flying carpet meeting Princess Jasmine at the palace balcony",
      aspect: "aspect-[736/1100]",
      width: 440,
      height: 650,
      positionClass: "bottom-4 md:bottom-8 right-2 md:right-14",
      isCarpet: false,
      sizeClass: "w-52 md:w-72",
    };
  };

  const character = getCharacterCutout();

  const handleAladdinClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    world.triggerWorldEvent("TRAVELER_CLICK", e.clientX, e.clientY);
    let msg = "Aladdin: “Do you trust me, Jasmine?” ✨";
    if (songId === 8) {
      msg = "Prince Ali: “Hold on tight, Jasmine… a whole new world awaits!” 🌌";
    } else if (songId >= 5) {
      msg = "Prince Ali: “Every moment with you feels like magic, Jasmine.” ✨";
    } else if (songId >= 3) {
      msg = "Prince Ali: “I'm so glad I found you, Jasmine…” 💫";
    }
    setShowLoveDialogue(msg);
    setTimeout(() => setShowLoveDialogue(null), 4500);
  };

  const handleJasmineClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    world.triggerWorldEvent("JASMINE_CLICK", e.clientX, e.clientY);
    let msg = "Jasmine: “A whole new world with you…” 💖";
    if (songId === 8) {
      msg = "Jasmine: “It’s all so magical… don’t let this flight ever end!” ✨";
    } else if (songId >= 5) {
      msg = "Jasmine: “I feel so safe right here beside you…” 💖";
    } else if (songId >= 3) {
      msg = "Jasmine: “Tell me more about your world…” 💫";
    }
    setShowLoveDialogue(msg);
    setTimeout(() => setShowLoveDialogue(null), 4500);
  };

  return (
    <motion.div
      key={character.src}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{
        opacity: 1,
        scale: 1,
        x: isReducedMotion ? 0 : mousePos.normalizedX * 10 + windOffset * 0.3,
        y: isReducedMotion ? 0 : mousePos.normalizedY * 6 - breathBass,
      }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{
        opacity: { duration: 0.8 },
        scale: { duration: 0.8 },
        x: { type: "spring", damping: 35, stiffness: 70 },
        y: { type: "spring", damping: 35, stiffness: 70 },
      }}
      className={`absolute ${character.positionClass} z-[7] pointer-events-none select-none ${
        character.isCarpet ? "animate-float" : ""
      }`}
    >
      {/* 1. Romantic Dialogue Speech Bubble */}
      <AnimatePresence>
        {showLoveDialogue && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.85 }}
            animate={{ opacity: 1, y: -24, scale: 1.05 }}
            exit={{ opacity: 0, y: -50, scale: 0.85 }}
            className="absolute -top-16 left-1/2 -translate-x-1/2 z-40 pointer-events-none flex items-center gap-2.5 px-4 py-2 rounded-full bg-midnight-950/95 border border-amber-400/60 shadow-[0_0_30px_rgba(245,158,11,0.65)] backdrop-blur-2xl whitespace-nowrap"
          >
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400 animate-pulse" />
            <span className="text-xs md:text-sm font-serif italic text-amber-100">
              {showLoveDialogue}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Transparent Character Cutout */}
      <div
        className={`relative ${character.sizeClass} ${character.aspect} flex items-center justify-center`}
      >
        {/* Soft Ambient Gold Backlight Halo */}
        <div
          className="absolute -inset-6 rounded-full pointer-events-none transition-all duration-1000 opacity-60"
          style={{
            background: `radial-gradient(circle, ${themeColor.glow} 0%, transparent 75%)`,
            filter: "blur(24px)",
          }}
        />

        {/* Authentic Transparent Image */}
        <div className="relative w-full h-full pointer-events-auto cursor-pointer drop-shadow-[0_15px_35px_rgba(0,0,0,0.85)]">
          <Image
            src={character.src}
            alt={character.alt}
            width={character.width}
            height={character.height}
            className="w-full h-full object-contain transform transition-transform duration-500 hover:scale-105"
            priority
          />

          {/* Left Touch / Click Zone: Aladdin / Prince Ali */}
          <div
            className="absolute inset-y-0 left-0 w-1/2 cursor-pointer z-20"
            onClick={handleAladdinClick}
            title="Aladdin / Prince Ali · Click to interact ✨"
          />

          {/* Right Touch / Click Zone: Princess Jasmine */}
          <div
            className="absolute inset-y-0 right-0 w-1/2 cursor-pointer z-20"
            onClick={handleJasmineClick}
            title="Princess Jasmine · Click to interact 💖"
          />
        </div>
      </div>
    </motion.div>
  );
};
