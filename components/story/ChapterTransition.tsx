"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WorldState } from "@/types/world";
import { Sparkles } from "lucide-react";

interface ChapterTransitionProps {
  world: WorldState;
}

export const ChapterTransition: React.FC<ChapterTransitionProps> = ({ world }) => {
  const { isTransitioning, currentSong } = world;

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-30 pointer-events-none flex items-center justify-center overflow-hidden"
        >
          {/* Subtle Ambient Starlight Flash - Soft Gold Glow */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.3, opacity: 0.4 }}
            exit={{ scale: 1.8, opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="w-[100vw] h-[100vh] rounded-full pointer-events-none"
            style={{
              background: `radial-gradient(circle, rgba(245, 158, 11, 0.35) 0%, rgba(56, 189, 248, 0.15) 40%, transparent 70%)`,
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};
