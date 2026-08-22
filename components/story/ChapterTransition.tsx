"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WorldState } from "@/types/world";
import { Sparkles } from "lucide-react";

interface ChapterTransitionProps {
  world: WorldState;
}

export const ChapterTransition: React.FC<ChapterTransitionProps> = ({ world }) => {
  const { isTransitioning, currentSong, isReducedMotion } = world;

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: isReducedMotion ? 0.4 : 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-40 pointer-events-none flex items-center justify-center overflow-hidden"
        >
          {/* Swirling Genie Cyan/Indigo Smoke Veil */}
          <div className="absolute inset-0 bg-midnight-950/70 backdrop-blur-md" />

          {/* Radial Smoke Flash */}
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1.4, opacity: 0.7 }}
            exit={{ scale: 2, opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="w-[120vw] h-[120vh] rounded-full"
            style={{
              background: `radial-gradient(circle, ${currentSong.themeColor.glow} 0%, rgba(6, 11, 25, 0.95) 65%)`,
            }}
          />

          {/* Emerging Chapter Badge */}
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 1.05, y: -20, opacity: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative z-10 text-center space-y-2 select-none"
          >
            <div className="flex items-center justify-center gap-2 text-amber-300 text-xs font-cinzel tracking-[0.25em] uppercase">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{currentSong.actRoman} · Chapter {String(currentSong.id).padStart(2, "0")}</span>
              <Sparkles className="w-4 h-4 text-amber-400" />
            </div>

            <h2 className="text-3xl md:text-5xl font-cinzel font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-200 drop-shadow-[0_0_30px_rgba(245,158,11,0.6)]">
              {currentSong.title}
            </h2>

            <p className="text-sm md:text-base font-serif italic text-amber-100/90 max-w-md mx-auto px-4">
              “{currentSong.quote}”
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
