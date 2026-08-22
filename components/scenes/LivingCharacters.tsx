"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { WorldState } from "@/types/world";
import { Heart, Sparkles } from "lucide-react";

interface LivingCharactersProps {
  world: WorldState;
}

export const LivingCharacters: React.FC<LivingCharactersProps> = ({ world }) => {
  const { currentSong } = world;
  const { id: songId } = currentSong;

  const [showLoveDialogue, setShowLoveDialogue] = useState<string | null>(null);

  // Determine character cutout based on curated 10-Song Progression
  // Elevated higher on mobile (bottom-36 to bottom-44) so they sit comfortably in the upper-mid screen
  const getCharacterCutout = () => {
    // Song 8 ("Gerua" - Cinematic Magic Carpet Flight across the sky)
    if (songId === 8) {
      return {
        src: "/images/characters/carpet_couple_flight_cutout.png",
        alt: "Prince Ali and Princess Jasmine soaring together on the Flying Magic Carpet",
        aspect: "aspect-square",
        width: 540,
        height: 540,
        positionClass: "bottom-44 md:bottom-20 right-2 md:right-16",
        isCarpet: true,
        sizeClass: "w-72 md:w-[440px]",
      };
    }

    // Songs 5, 6, 7, 9, 10 (Admiration, Beauty & Deep Affection - download.jpg)
    if (songId >= 5) {
      return {
        src: "/images/characters/jasmine_head_shoulder_cutout.png",
        alt: "Jasmine resting her head tenderly on Prince Ali's shoulder beneath the moon",
        aspect: "aspect-square",
        width: 560,
        height: 560,
        positionClass: "bottom-36 md:bottom-4 right-0 md:right-8",
        isCarpet: false,
        sizeClass: "w-72 md:w-[460px]",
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
        positionClass: "bottom-36 md:bottom-8 right-2 md:right-10",
        isCarpet: false,
        sizeClass: "w-64 md:w-84",
      };
    }

    // Default / Song 1 & 2 ("Pehli Dafa" & "Tere Sang Yaara" - First Notice & Presence)
    return {
      src: "/images/characters/aladdin_jasmine_cutout.png",
      alt: "Aladdin on flying carpet meeting Princess Jasmine at the palace balcony",
      aspect: "aspect-[736/1100]",
      width: 440,
      height: 650,
      positionClass: "bottom-36 md:bottom-8 right-1 md:right-12",
      isCarpet: false,
      sizeClass: "w-60 md:w-80",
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
    setTimeout(() => setShowLoveDialogue(null), 5000);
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
    setTimeout(() => setShowLoveDialogue(null), 5000);
  };

  return (
    <>
      {/* 1. Global Romantic Dialogue Toast Card (Centered on Mobile, Perfectly Visible, No Edge Cutoff) */}
      <AnimatePresence>
        {showLoveDialogue && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.92 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed top-24 inset-x-4 max-w-sm mx-auto md:top-28 md:right-16 md:left-auto md:max-w-md z-50 pointer-events-none flex items-center justify-center gap-2.5 px-5 py-3 rounded-2xl bg-midnight-950/95 border border-amber-400/70 shadow-[0_12px_40px_rgba(0,0,0,0.85)] backdrop-blur-2xl text-center"
          >
            <Sparkles className="w-4 h-4 text-amber-400 shrink-0 animate-spin" style={{ animationDuration: "6s" }} />
            <Heart className="w-4 h-4 text-rose-400 fill-rose-400 animate-pulse shrink-0" />
            <span className="text-xs md:text-sm font-serif italic text-amber-100 leading-snug">
              {showLoveDialogue}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Character Image Container with Interactive Hit Targets (Elevated Higher on Mobile) */}
      <div
        className={`absolute ${character.positionClass} z-[7] pointer-events-none select-none transition-all duration-700 ease-out ${
          character.isCarpet ? "animate-float" : ""
        }`}
      >
        <div className={`relative ${character.sizeClass} ${character.aspect} drop-shadow-[0_15px_35px_rgba(0,0,0,0.85)]`}>
          <Image
            key={character.src}
            src={character.src}
            alt={character.alt}
            fill
            priority
            className="w-full h-full object-contain pointer-events-none transition-opacity duration-500"
            sizes="(max-width: 768px) 300px, 460px"
          />

          {/* Clickable Target: Aladdin (Wider touch area for phones) */}
          <div
            onClick={handleAladdinClick}
            className="absolute bottom-[5%] left-[2%] w-[48%] h-[70%] pointer-events-auto cursor-pointer rounded-full active:scale-95 transition-transform"
            title="Tap Aladdin"
          />

          {/* Clickable Target: Princess Jasmine (Wider touch area for phones) */}
          <div
            onClick={handleJasmineClick}
            className="absolute top-[2%] right-[2%] w-[48%] h-[70%] pointer-events-auto cursor-pointer rounded-full active:scale-95 transition-transform"
            title="Tap Princess Jasmine"
          />
        </div>
      </div>
    </>
  );
};
