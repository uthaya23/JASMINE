"use client";

import React, { useRef } from "react";
import { WorldState } from "@/types/world";
import { motion } from "framer-motion";
import { StarFieldCanvas } from "./StarFieldCanvas";
import { FloatingLanterns } from "./FloatingLanterns";
import { LivingCharacters } from "./LivingCharacters";
import { DivineLovePrologue } from "./DivineLovePrologue";
import { Genie } from "./Genie";
import { MagicLamp } from "./MagicLamp";
import { FireflySystem } from "./FireflySystem";
import { ActWorldCanvas } from "./ActWorldCanvas";
import { DreamMode } from "./DreamMode";
import { ForegroundFraming } from "./ForegroundFraming";
import { LivingWorldBackground } from "./LivingWorldBackground";

interface SceneManagerProps {
  world: WorldState;
  onSwipeNext?: () => void;
  onSwipePrev?: () => void;
}

export const SceneManager: React.FC<SceneManagerProps> = ({ world, onSwipeNext, onSwipePrev }) => {
  const { currentSong, isMobile, isReducedMotion } = world;
  const { environmentType, themeColor } = currentSong;

  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  // Mobile horizontal swipe gestures (Swipe Left = Next, Swipe Right = Prev)
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current || e.changedTouches.length === 0) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;

    // Only register horizontal swipe if dx is greater than vertical movement
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0 && onSwipeNext) {
        onSwipeNext();
      } else if (dx > 0 && onSwipePrev) {
        onSwipePrev();
      }
    }
    touchStartRef.current = null;
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative w-full h-full min-h-screen overflow-hidden select-none bg-midnight-950"
      style={{
        backgroundColor: "#020617",
      }}
    >
      {/* ========================================================================= */}
      {/* LAYER 0: Cinema Masterpiece Living Landscape (Acts 1-5 World States)     */}
      {/* ========================================================================= */}
      <LivingWorldBackground world={world} />

      {/* ========================================================================= */}
      {/* LAYER 1 (1x): Distant Celestial Stardust Twinkles                         */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none z-[1] opacity-60">
        <StarFieldCanvas world={world} />
      </div>

      {/* ========================================================================= */}
      {/* LAYER 2 (2x): Floating Sky Lanterns                                       */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none z-[3]">
        <FloatingLanterns world={world} />
      </div>

      {/* ========================================================================= */}
      {/* LAYER 4 (4x): Rigged Living Characters, Living Smoke Genie, Magic Lamp    */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none z-[5]">
        {/* Animated Living Characters: Aladdin & Jasmine */}
        <LivingCharacters world={world} />

        {/* The Magic Brass Lamp */}
        <MagicLamp world={world} />

        {/* The Supernatural Smoke Spirit Genie */}
        <Genie world={world} />

        {/* Sacred Celestial Realm (Act III) */}
        {environmentType === "celestial" && <DivineLovePrologue world={world} />}
      </div>

      {/* ========================================================================= */}
      {/* LAYER 5 (4.5x): Targeted Firefly Swarms, Feathers, Petals, Doves         */}
      {/* ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none z-[6]">
        <FireflySystem world={world} />
        <ActWorldCanvas world={world} />
      </div>

      {/* ========================================================================= */}
      {/* LAYER 6: Global Atmospheric Fog & Dream Mode                             */}
      {/* ========================================================================= */}
      <div
        className="absolute inset-0 pointer-events-none z-[7] opacity-25 transition-colors duration-1000"
        style={{
          background: `radial-gradient(circle at 50% 65%, ${themeColor.glow} 0%, transparent 65%)`,
        }}
      />
      <DreamMode world={world} />

      {/* ========================================================================= */}
      {/* LAYER 7: Volumetric God Rays & Ground Mist Framing                       */}
      {/* ========================================================================= */}
      <ForegroundFraming world={world} />
    </div>
  );
};
