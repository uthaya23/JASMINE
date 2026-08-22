"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WorldState } from "@/types/world";
import { Sparkles } from "lucide-react";
import { synthEngine } from "@/utils/synthAudio";

interface MagicLampProps {
  world: WorldState;
}

export const MagicLamp: React.FC<MagicLampProps> = ({ world }) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isRubbing, setIsRubbing] = useState<boolean>(false);
  const [rubCount, setRubCount] = useState<number>(0);
  const [showGoldenDust, setShowGoldenDust] = useState<boolean>(false);
  const clickCountRef = useRef<number>(0);
  const clickTimerRef = useRef<number | null>(null);
  const lastMousePosRef = useRef<{ x: number; y: number } | null>(null);

  const { audio, lampRubProgress } = world;
  const audioGlow = audio.smoothedBass * 28;

  // Rubbing Detection with mouse movements over the lamp
  const handleMouseMove = (e: React.MouseEvent) => {
    if (lastMousePosRef.current) {
      const dx = Math.abs(e.clientX - lastMousePosRef.current.x);
      const dy = Math.abs(e.clientY - lastMousePosRef.current.y);
      if (dx > 8 || dy > 8) {
        setIsRubbing(true);
        setRubCount((prev) => {
          const next = prev + 1;
          if (next % 4 === 0) {
            synthEngine.playSparkle();
            world.rubLamp(20);
          }
          if (next >= 16) {
            setShowGoldenDust(true);
            setTimeout(() => setShowGoldenDust(false), 3500);
            return 0;
          }
          return next;
        });
      }
    }
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsRubbing(false);
    lastMousePosRef.current = null;
  };

  // Click & 3-Click Easter Egg Detection
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    world.triggerSparkle(e.clientX, e.clientY, "#F59E0B");
    world.recordClickMemory(e.clientX, e.clientY);

    clickCountRef.current += 1;
    if (clickTimerRef.current) clearTimeout(clickTimerRef.current);

    clickTimerRef.current = window.setTimeout(() => {
      if (clickCountRef.current >= 3) {
        // 3-Click Lamp Easter Egg
        synthEngine.playMoonChime();
        world.setGenieState("EASTER_EGG", "Three rubs for three wishes… or just one great song! 🧞‍♂️✨");
        setTimeout(() => world.setGenieState(world.currentSong.genieMood || "IDLE"), 6000);
      } else if (clickCountRef.current === 2) {
        world.summonGenieFromLamp();
      }
      clickCountRef.current = 0;
    }, 350);
  };

  return (
    <>
      {/* Full-screen Golden Dust Burst when rubbed */}
      <AnimatePresence>
        {showGoldenDust && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="fixed inset-0 pointer-events-none z-30 flex items-center justify-center"
          >
            <div className="w-[120vw] h-[120vh] rounded-full bg-gradient-to-r from-amber-400/25 via-yellow-300/30 to-amber-500/20 blur-3xl animate-pulse" />
          </motion.div>
        )}
      </AnimatePresence>

      <div
        className="absolute bottom-16 md:bottom-20 left-6 md:left-24 z-[9] select-none pointer-events-auto cursor-pointer group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={handleClick}
        title="Magic Lamp: Rub with mouse or double-click to summon Genie ✨"
      >
        <motion.div
          animate={{
            scale: isRubbing ? 1.15 : isHovered ? 1.08 : 1,
            rotate: isRubbing ? [-2, 2, -2] : isHovered ? [-1, 1, -1] : 0,
          }}
          transition={{ type: "spring", damping: 15, stiffness: 220 }}
          className="relative flex items-center justify-center"
        >
          {/* Volumetric Lamp Aura (Breathing Animation) */}
          <div
            className="absolute rounded-full transition-all duration-300 pointer-events-none"
            style={{
              width: `${80 + audioGlow * 1.6 + (lampRubProgress * 0.4)}px`,
              height: `${60 + audioGlow * 1.6 + (lampRubProgress * 0.4)}px`,
              background:
                isRubbing || lampRubProgress > 40
                  ? "radial-gradient(ellipse at center, rgba(245, 158, 11, 0.8) 0%, rgba(56, 189, 248, 0.4) 60%, transparent 80%)"
                  : "radial-gradient(ellipse at center, rgba(245, 158, 11, 0.45) 0%, rgba(217, 119, 6, 0.15) 60%, transparent 80%)",
              filter: `blur(${10 + audioGlow * 0.5}px)`,
            }}
          />

          {/* Smoke Puff when Rubbing */}
          {isRubbing && (
            <motion.div
              initial={{ scale: 0.5, y: 0, opacity: 0.8 }}
              animate={{ scale: 1.5, y: -25, opacity: 0 }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="absolute -top-6 left-2 w-8 h-8 rounded-full bg-cyan-300/40 blur-md pointer-events-none"
            />
          )}

          {/* Ornate Brass Lamp SVG */}
          <svg
            width="85"
            height="55"
            viewBox="0 0 100 65"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_0_18px_rgba(245,158,11,0.65)]"
          >
            <defs>
              <linearGradient id="lampBrassGrad3" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FEF08A" />
                <stop offset="35%" stopColor="#F59E0B" />
                <stop offset="70%" stopColor="#D97706" />
                <stop offset="100%" stopColor="#78350F" />
              </linearGradient>

              <linearGradient id="spoutFlameGrad3" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#F59E0B" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
            </defs>

            {/* Lamp Flame Wisp */}
            <path
              d="M 16,28 C 13,20 18,10 20,4 C 22,10 27,18 24,28 Z"
              fill="url(#spoutFlameGrad3)"
              opacity="0.95"
              className="animate-pulse"
            />
            <circle cx="20" cy="6" r="3" fill="#FEF08A" className="animate-ping" />

            {/* Lamp Base Pedestal */}
            <ellipse cx="50" cy="58" rx="22" ry="5" fill="url(#lampBrassGrad3)" />
            <rect x="42" y="50" width="16" height="8" rx="2" fill="url(#lampBrassGrad3)" />

            {/* Lamp Belly */}
            <path
              d="M 28,48 C 22,40 25,32 38,30 C 50,28 72,28 80,38 C 84,44 76,52 62,52 C 48,52 34,52 28,48 Z"
              fill="url(#lampBrassGrad3)"
            />

            {/* Lamp Spout */}
            <path d="M 32,34 C 20,32 14,24 16,28 C 18,32 26,42 34,44 Z" fill="url(#lampBrassGrad3)" />

            {/* Ornate Lid & Top Knob */}
            <path d="M 44,28 Q 55,22 66,28 Z" fill="url(#lampBrassGrad3)" />
            <circle cx="55" cy="22" r="3.5" fill="#FEF08A" />

            {/* Curved Handle */}
            <path d="M 76,34 C 92,26 95,48 76,50 C 86,46 84,34 76,34 Z" fill="url(#lampBrassGrad3)" />

            {/* Intricate Filigree Engraving */}
            <path d="M 36,40 Q 55,46 72,40" stroke="#78350F" strokeWidth="1.4" fill="none" />
            <circle cx="54" cy="42" r="1.5" fill="#FEF3C7" />
          </svg>

          {/* Hover / Rub Hint Tooltip */}
          {isHovered && (
            <motion.div
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute -top-8 px-3 py-1 rounded-full bg-midnight-950/90 border border-amber-400/40 text-amber-300 text-[11px] whitespace-nowrap font-sans pointer-events-none shadow-lg flex items-center gap-1.5"
            >
              <Sparkles className="w-3 h-3 text-amber-400 animate-spin" />
              <span>Rub with mouse to summon 🧞‍♂️</span>
            </motion.div>
          )}
        </motion.div>
      </div>
    </>
  );
};
