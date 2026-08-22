"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WorldState } from "@/types/world";
import { Sparkles } from "lucide-react";

interface GenieProps {
  world: WorldState;
}

export const Genie: React.FC<GenieProps> = ({ world }) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isBlinking, setIsBlinking] = useState<boolean>(false);

  const {
    genieState,
    geniePosition,
    genieWhisper,
    genieGazeTarget,
    audio,
    mousePos,
    isReducedMotion,
  } = world;

  // Blinking timer
  useEffect(() => {
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => setIsBlinking(false), 200);
    }, 4800);
    return () => clearInterval(blinkInterval);
  }, []);

  if (genieState === "HIDDEN") return null;

  // Audio reactivity
  const audioGlow = audio.smoothedMid * 30;
  const audioFloat = audio.smoothedBass * 15;
  const audioSparks = audio.smoothedHigh * 20;

  // Contextual Positioning Styles (Anchored cleanly on the left terrace above the lamp)
  const getPositionStyles = () => {
    return {
      bottom: "22%",
      left: "6%",
      scale: 0.95,
    };
  };

  const pos = getPositionStyles();

  // Eye Gaze Tracking: Target vs Cursor
  let gazeX = mousePos.normalizedX * 2.2;
  let gazeY = mousePos.normalizedY * 1.8;

  if (genieGazeTarget) {
    gazeX = genieGazeTarget.x > window.innerWidth * 0.5 ? 2.5 : -2.5;
    gazeY = genieGazeTarget.y > window.innerHeight * 0.5 ? 2.0 : -2.0;
  }

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    world.triggerWorldEvent("GENIE_CLICK", e.clientX, e.clientY);
  };

  const handleDoubleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    world.triggerPortal();
  };

  const isResting = genieState === "PAUSED" || genieState === "RESTING";
  const isSpinning = genieState === "SPIN" || genieState === "TRANSITIONING";
  const isLaughing = genieState === "LAUGHING";

  return (
    <motion.div
      className="absolute select-none pointer-events-auto cursor-pointer z-[8]"
      style={{
        ...pos,
      }}
      animate={{
        y: isResting ? 0 : isLaughing ? [-20, 0, -20] : [-10 - audioFloat, 12, -10 - audioFloat],
        x: isReducedMotion ? 0 : mousePos.normalizedX * 10,
        rotate: isSpinning ? [0, 360, 720] : isResting ? 0 : [-2, 2, -2],
        scale: pos.scale * (isHovered ? 1.08 : 1),
      }}
      transition={{
        y: { repeat: isResting ? 0 : Infinity, duration: isLaughing ? 0.7 : 5.5, ease: "easeInOut" },
        x: { type: "spring", damping: 25 },
        rotate: { repeat: isSpinning ? 0 : Infinity, duration: isSpinning ? 1.2 : 6, ease: "easeInOut" },
        scale: { duration: 0.4 },
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      title="The Living Genie: Click for Magic, Double-Click for Portal ✨"
    >
      {/* 1. Cast Local Environmental Light (illuminates palace/lanterns around him) */}
      <div
        className="absolute -inset-16 rounded-full pointer-events-none transition-all duration-700 mix-blend-screen"
        style={{
          background: "radial-gradient(circle, rgba(56, 189, 248, 0.45) 0%, rgba(2, 132, 199, 0.2) 45%, transparent 75%)",
          filter: `blur(${24 + audioGlow * 0.5}px)`,
        }}
      />

      {/* 2. Swirling Portal Vortex */}
      {genieState === "PORTAL" && (
        <motion.div
          initial={{ scale: 0, opacity: 0, rotate: 0 }}
          animate={{ scale: 1.9, opacity: 0.95, rotate: 720 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="absolute -top-16 -left-12 w-56 h-56 rounded-full border-2 border-cyan-300/80 border-dashed pointer-events-none flex items-center justify-center shadow-[0_0_60px_#38BDF8]"
        >
          <div className="w-40 h-40 rounded-full bg-gradient-to-tr from-cyan-400/50 via-purple-600/40 to-amber-300/30 blur-xl animate-spin" />
          <Sparkles className="w-10 h-10 text-cyan-100 animate-ping" />
        </motion.div>
      )}

      {/* 3. Supernatural Spirit Graphic (Volumetric, semi-transparent, no cartoon sticker lines) */}
      <svg
        width="140"
        height="210"
        viewBox="0 0 140 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_0_25px_rgba(56,189,248,0.85)] transition-transform duration-300"
      >
        <defs>
          {/* Volumetric Spirit Gradient */}
          <radialGradient id="spiritBodyGrad" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="25%" stopColor="#BAE6FD" stopOpacity="0.85" />
            <stop offset="60%" stopColor="#38BDF8" stopOpacity="0.65" />
            <stop offset="90%" stopColor="#0284C7" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#0369A1" stopOpacity="0" />
          </radialGradient>

          {/* Undulating Smoke Tail Gradient (dissolves cleanly into background) */}
          <linearGradient id="dissolvingSmokeGrad" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.75" />
            <stop offset="40%" stopColor="#0284C7" stopOpacity="0.5" />
            <stop offset="75%" stopColor="#0E1A38" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#030712" stopOpacity="0" />
          </linearGradient>

          {/* Luminous Gold Filigree */}
          <linearGradient id="spiritGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="60%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
        </defs>

        {/* ATMOSPHERIC HALO AURA */}
        <circle cx="70" cy="55" r="45" fill="#38BDF8" opacity="0.25" className="animate-pulse" />

        {/* DISSOLVING UNDULATING SMOKE TAIL */}
        <motion.path
          d="M 70,135 C 45,160 95,180 70,210 C 62,185 40,165 70,135 Z"
          fill="url(#dissolvingSmokeGrad)"
          animate={{
            d: [
              "M 70,135 C 45,160 95,180 70,210 C 62,185 40,165 70,135 Z",
              "M 70,135 C 95,158 45,185 70,210 C 78,185 52,155 70,135 Z",
              "M 70,135 C 45,160 95,180 70,210 C 62,185 40,165 70,135 Z",
            ],
          }}
          transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut" }}
        />

        {/* FLUTTERING SMOKE PARTICLES */}
        <circle cx="58" cy="162" r="3.5" fill="#BAE6FD" opacity="0.7" className="animate-ping" />
        <circle cx="82" cy="178" r="2.8" fill="#FEF08A" opacity="0.8" className="animate-pulse" />
        <circle cx="66" cy="192" r="2.2" fill="#38BDF8" opacity="0.6" className="animate-pulse" />

        {/* SPIRIT TORSO */}
        <path
          d="M 48,85 C 42,110 52,135 70,138 C 88,135 98,110 92,85 C 92,78 48,78 48,85 Z"
          fill="url(#spiritBodyGrad)"
        />

        {/* ETHEREAL WAISTBAND */}
        <path d="M 50,114 Q 70,122 90,114 L 88,120 Q 70,128 52,120 Z" fill="url(#spiritGoldGrad)" opacity="0.85" />
        <circle cx="70" cy="121" r="2.5" fill="#FFFBEB" />

        {/* LEFT ARM */}
        <motion.path
          d={
            isHovered
              ? "M 48,88 C 28,74 18,55 28,44 C 34,50 38,68 46,82 Z"
              : "M 48,88 C 30,95 28,114 42,120 C 46,116 44,102 50,96 Z"
          }
          fill="url(#spiritBodyGrad)"
          transition={{ duration: 0.35 }}
        />
        <rect x="30" y="104" width="8" height="5" rx="2" fill="url(#spiritGoldGrad)" opacity="0.8" />

        {/* RIGHT ARM (Raises for magic) */}
        <motion.path
          d={
            genieState === "MAGIC" || genieState === "PORTAL"
              ? "M 92,88 C 112,72 122,54 112,42 C 104,46 100,66 88,80 Z"
              : "M 92,88 C 110,95 112,114 98,120 C 94,116 96,102 90,96 Z"
          }
          fill="url(#spiritBodyGrad)"
          transition={{ duration: 0.35 }}
        />
        <rect x="100" y="104" width="8" height="5" rx="2" fill="url(#spiritGoldGrad)" opacity="0.8" />
        {(genieState === "MAGIC" || genieState === "PORTAL") && (
          <circle cx="114" cy="40" r="4.5" fill="#FEF08A" className="animate-ping" />
        )}

        {/* SPIRIT HEAD */}
        <path
          d="M 54,50 C 52,70 60,78 70,78 C 80,78 88,70 86,50 C 86,32 54,32 54,50 Z"
          fill="url(#spiritBodyGrad)"
        />

        {/* FLOWING CELESTIAL TOPKNOT */}
        <motion.path
          d="M 67,35 C 62,20 78,12 88,14 C 94,16 92,28 83,30 C 78,32 72,34 69,36 Z"
          fill="#0C4A6E"
          opacity="0.85"
          animate={{
            d: [
              "M 67,35 C 62,20 78,12 88,14 C 94,16 92,28 83,30 C 78,32 72,34 69,36 Z",
              "M 67,35 C 58,18 82,10 92,12 C 96,16 92,30 83,32 C 78,33 72,35 69,36 Z",
              "M 67,35 C 62,20 78,12 88,14 C 94,16 92,28 83,30 C 78,32 72,34 69,36 Z",
            ],
          }}
          transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
        />
        <circle cx="70" cy="35" r="4" fill="url(#spiritGoldGrad)" />

        {/* MYSTICAL BEARD */}
        <path d="M 62,72 Q 70,83 78,72 Q 70,78 62,72 Z" fill="#0C4A6E" opacity="0.75" />

        {/* EYES (Tracking gazeTarget / Cursor + Blinking) */}
        {!isBlinking ? (
          <g transform={`translate(${gazeX}, ${gazeY})`}>
            {/* Left Eye */}
            <ellipse cx="61" cy="52" rx="3.5" ry="2.3" fill="#FFFFFF" />
            <circle cx="61" cy="52" r="1.6" fill="#0369A1" />
            <circle cx="60.5" cy="51.5" r="0.7" fill="#FFFFFF" />

            {/* Right Eye */}
            <ellipse cx="79" cy="52" rx="3.5" ry="2.3" fill="#FFFFFF" />
            <circle cx="79" cy="52" r="1.6" fill="#0369A1" />
            <circle cx="78.5" cy="51.5" r="0.7" fill="#FFFFFF" />
          </g>
        ) : (
          <g>
            <line x1="57.5" y1="52" x2="64.5" y2="52" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
            <line x1="75.5" y1="52" x2="82.5" y2="52" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
          </g>
        )}

        {/* GENTLE SMILE */}
        <path d="M 64,64 Q 70,70 76,64" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" fill="none" />

        {/* POINTED EARS */}
        <path d="M 54,50 L 46,46 L 53,54 Z" fill="url(#spiritBodyGrad)" />
        <path d="M 86,50 L 94,46 L 87,54 Z" fill="url(#spiritBodyGrad)" />
        <circle cx="93" cy="51" r="2" stroke="url(#spiritGoldGrad)" strokeWidth="1.2" fill="none" />
      </svg>

      {/* 4. Poetic Fairytale Whisper Bubble */}
      <AnimatePresence>
        {genieWhisper && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.9 }}
            className="absolute -top-16 -left-32 md:-left-48 px-4 py-2.5 rounded-2xl bg-midnight-950/90 border border-cyan-400/40 text-cyan-200 text-xs md:text-sm font-serif italic shadow-[0_0_30px_rgba(56,189,248,0.45)] backdrop-blur-2xl whitespace-nowrap z-30 pointer-events-none"
          >
            <span>“{genieWhisper}”</span>
            <div className="absolute -bottom-1.5 right-14 w-3.5 h-3.5 bg-midnight-950/90 border-r border-b border-cyan-400/40 rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
