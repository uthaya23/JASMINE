"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WorldState } from "@/types/world";
import { synthEngine } from "@/utils/synthAudio";

interface MoonProps {
  world: WorldState;
}

export const Moon: React.FC<MoonProps> = ({ world }) => {
  const [clickCount, setClickCount] = useState<number>(0);
  const [isPressing, setIsPressing] = useState<boolean>(false);
  const [showPoeticQuote, setShowPoeticQuote] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const {
    moonState,
    audio,
    currentSong,
    mousePos,
    isReducedMotion,
  } = world;

  const audioHalo = audio.smoothedBass * 25;
  const moonIntensity = currentSong.moonIntensity ?? 0.85;

  // Proximity to Moon (top right: x ~ 80%, y ~ 18%)
  const moonScreenX = typeof window !== "undefined" ? window.innerWidth * 0.82 : 800;
  const moonScreenY = typeof window !== "undefined" ? window.innerHeight * 0.18 : 150;
  const dx = mousePos.x - moonScreenX;
  const dy = mousePos.y - moonScreenY;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const proximityGlow = Math.max(0, 1 - dist / 500);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newCount = clickCount + 1;
    setClickCount(newCount);

    world.triggerWorldEvent("MOON_CLICK", e.clientX, e.clientY);

    if (newCount === 1) {
      setTimeout(() => setClickCount(0), 1200);
    } else if (newCount === 2) {
      world.applyConstellationPreset("HEART");
      setClickCount(0);
    }
  };

  const handleMouseDown = () => {
    setIsPressing(true);
    const timer = setTimeout(() => {
      synthEngine.playMoonChime();
      setShowPoeticQuote(true);
      setTimeout(() => setShowPoeticQuote(false), 7000);
    }, 1200);

    const clearPress = () => {
      clearTimeout(timer);
      setIsPressing(false);
      window.removeEventListener("mouseup", clearPress);
    };
    window.addEventListener("mouseup", clearPress);
  };

  return (
    <div className="absolute inset-0 pointer-events-none z-[2] select-none">
      <motion.div
        className="absolute top-10 md:top-14 right-10 md:right-28 pointer-events-auto cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={handleClick}
        onMouseDown={handleMouseDown}
        animate={{
          scale: isHovered ? 1.08 : 1,
          y: isReducedMotion ? 0 : [0, 6, 0],
        }}
        transition={{
          y: { repeat: Infinity, duration: 8, ease: "easeInOut" },
          scale: { duration: 0.3 },
        }}
        title="The Living Celestial Moon · Click for Aura Pulse, Double-Click for Heart, Long-Press for Secret"
      >
        {/* Volumetric Radial Moonlight Aura */}
        <div
          className="absolute -inset-16 rounded-full pointer-events-none transition-all duration-700"
          style={{
            background: "radial-gradient(circle, rgba(254, 240, 138, 0.45) 0%, rgba(245, 158, 11, 0.18) 45%, transparent 75%)",
            filter: `blur(${25 + audioHalo + proximityGlow * 20}px)`,
            opacity: moonIntensity,
          }}
        />

        {/* Ambient Moonlight Rays */}
        <div
          className="absolute -inset-24 rounded-full pointer-events-none opacity-25 animate-spin"
          style={{
            background: "conic-gradient(from 0deg, transparent 0deg, rgba(254, 240, 138, 0.25) 45deg, transparent 90deg, rgba(254, 240, 138, 0.25) 180deg, transparent 270deg)",
            filter: "blur(20px)",
            animationDuration: "40s",
          }}
        />

        {/* Moon Vector Graphic with Surface Craters */}
        <svg
          width="110"
          height="110"
          viewBox="0 0 110 110"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-[0_0_35px_rgba(254,240,138,0.85)] relative z-10"
        >
          <defs>
            <radialGradient id="moonBodyGrad" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="45%" stopColor="#FEF9C3" />
              <stop offset="85%" stopColor="#FEF08A" />
              <stop offset="100%" stopColor="#FDE047" />
            </radialGradient>
          </defs>

          {/* Glowing Moon Sphere */}
          <circle cx="55" cy="55" r="48" fill="url(#moonBodyGrad)" />

          {/* Lunar Surface Texture / Craters */}
          <circle cx="40" cy="38" r="8" fill="#FDE047" opacity="0.4" />
          <circle cx="68" cy="46" r="11" fill="#FDE047" opacity="0.35" />
          <circle cx="50" cy="72" r="14" fill="#FDE047" opacity="0.3" />
          <circle cx="32" cy="62" r="6" fill="#FDE047" opacity="0.35" />

          {/* Smiling Crescent Mode */}
          {moonState === "SMILING" && (
            <g className="animate-pulse">
              <path d="M 40,55 Q 55,70 70,55" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" fill="none" />
              <ellipse cx="44" cy="44" rx="2.5" ry="1.5" fill="#B45309" />
              <ellipse cx="66" cy="44" rx="2.5" ry="1.5" fill="#B45309" />
            </g>
          )}
        </svg>

        {/* Drifting Translucent Moon Clouds */}
        <motion.div
          className="absolute -top-4 -left-10 w-44 h-16 rounded-full bg-gradient-to-r from-transparent via-cyan-900/35 to-transparent blur-md pointer-events-none"
          animate={{
            x: isReducedMotion ? 0 : [-20, 20, -20],
          }}
          transition={{ repeat: Infinity, duration: 16, ease: "easeInOut" }}
        />

        {/* Secret Poetic Message Modal on Long Press */}
        <AnimatePresence>
          {showPoeticQuote && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.9 }}
              className="absolute top-28 right-0 w-72 p-3.5 rounded-2xl bg-midnight-950/95 border border-amber-400/50 shadow-[0_0_35px_rgba(245,158,11,0.6)] backdrop-blur-2xl text-center z-40"
            >
              <p className="text-xs md:text-sm font-serif italic text-amber-200 leading-relaxed">
                “Love shines brightest when patience guards it.”
              </p>
              <div className="mt-1.5 text-[10px] uppercase tracking-widest text-amber-400/80">
                ✨ Dedicated to Jasmine
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
