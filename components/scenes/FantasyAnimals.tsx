"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WorldState } from "@/types/world";

interface FantasyAnimalsProps {
  world: WorldState;
}

export const FantasyAnimals: React.FC<FantasyAnimalsProps> = ({ world }) => {
  const [showFalcon, setShowFalcon] = useState<boolean>(false);
  const [showFox, setShowFox] = useState<boolean>(false);

  const { actId, mousePos, isReducedMotion } = world;
  const isAct5 = actId === 5;

  // Periodic White Falcon event
  useEffect(() => {
    if (isReducedMotion) return;
    const falconInterval = setInterval(() => {
      if (Math.random() > 0.35) {
        setShowFalcon(true);
        setTimeout(() => setShowFalcon(false), 9500);
      }
    }, 35000);
    return () => clearInterval(falconInterval);
  }, [isReducedMotion]);

  // Periodic Desert Fox crossing dunes
  useEffect(() => {
    if (isReducedMotion) return;
    const foxInterval = setInterval(() => {
      if (Math.random() > 0.4 && actId !== 3) {
        setShowFox(true);
        setTimeout(() => setShowFox(false), 13000);
      }
    }, 40000);
    return () => clearInterval(foxInterval);
  }, [actId, isReducedMotion]);

  if (isReducedMotion) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-[6] overflow-hidden">
      {/* 1. White Falcon Soaring Across the Sky & Circling Moon */}
      <AnimatePresence>
        {showFalcon && (
          <motion.div
            initial={{ x: "-10vw", y: "16vh", scale: 0.85, opacity: 0 }}
            animate={{
              x: "115vw",
              y: ["16vh", "10vh", "22vh", "14vh"],
              opacity: [0, 0.95, 0.95, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 9.5, ease: "easeInOut" }}
            className="absolute flex items-center gap-1.5"
          >
            <svg
              width="48"
              height="26"
              viewBox="0 0 60 30"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-[0_0_10px_rgba(255,255,255,0.9)]"
            >
              <path d="M 30,15 Q 15,2 0,6 Q 16,14 26,18 Q 30,22 34,18 Q 44,14 60,6 Q 45,2 30,15 Z" fill="#F8FAFC" />
              <polygon points="26,18 34,18 30,28" fill="#E2E8F0" />
              <polygon points="30,8 32,15 28,15" fill="#FEF08A" />
            </svg>
            <div className="w-1.5 h-1.5 rounded-full bg-white/80 blur-xs" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Desert Fox Running Across Dunes (Follows Cursor Proximity) */}
      <AnimatePresence>
        {showFox && (
          <motion.div
            initial={{ x: "105vw", y: "83vh", opacity: 0 }}
            animate={{
              x: "-10vw",
              y: mousePos.y > 500 ? "81vh" : "83vh",
              opacity: [0, 0.9, 0.9, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{ duration: 13, ease: "linear" }}
            className="absolute"
          >
            <svg
              width="44"
              height="26"
              viewBox="0 0 50 30"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-[0_0_8px_rgba(245,158,11,0.6)]"
            >
              <ellipse cx="25" cy="18" rx="14" ry="7" fill="#78350F" />
              <polygon points="12,14 6,4 16,10" fill="#92400E" />
              <polygon points="16,14 14,3 20,10" fill="#92400E" />
              <circle cx="12" cy="15" r="5" fill="#92400E" />
              <polygon points="6,15 12,17 12,13" fill="#D97706" />
              <path d="M 38,18 Q 48,12 46,24 Q 40,24 36,20 Z" fill="#B45309" />
              <circle cx="46" cy="21" r="3" fill="#FEF3C7" opacity="0.85" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Noble White Stallion / Horse on Dawn Dune (Act V & Finale) */}
      {isAct5 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 0.85, scale: 1 }}
          className="absolute bottom-20 left-12 md:left-28 z-[5]"
        >
          <svg
            width="55"
            height="50"
            viewBox="0 0 60 55"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-[0_0_12px_rgba(254,243,199,0.7)]"
          >
            {/* White Horse Silhouette */}
            <path
              d="M 12,48 L 15,35 L 22,34 L 28,38 L 38,36 L 44,48 L 41,48 L 36,38 L 26,38 L 20,48 Z"
              fill="#FEF3C7"
            />
            {/* Horse Torso */}
            <ellipse cx="28" cy="32" rx="14" ry="8" fill="#FFFBEB" />
            {/* Neck and Head */}
            <path d="M 18,30 L 12,16 L 8,12 L 12,10 L 18,14 L 24,26 Z" fill="#FFFBEB" />
            {/* Mane & Ears */}
            <polygon points="12,10 13,6 15,10" fill="#FEF08A" />
            <path d="M 16,12 Q 22,18 20,28" stroke="#FEF08A" strokeWidth="2" fill="none" />
            {/* Tail */}
            <path d="M 40,30 Q 48,34 46,44" stroke="#FEF3C7" strokeWidth="2.5" fill="none" />
          </svg>
        </motion.div>
      )}
    </div>
  );
};
