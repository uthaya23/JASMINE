"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { WorldState } from "@/types/world";
import { Sparkles } from "lucide-react";

interface DreamModeProps {
  world: WorldState;
}

export const DreamMode: React.FC<DreamModeProps> = ({ world }) => {
  const { isDreamMode } = world;

  return (
    <AnimatePresence>
      {isDreamMode && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 3, ease: "easeInOut" }}
          className="absolute inset-0 pointer-events-none z-[8] overflow-hidden"
        >
          {/* Surreal Dream Atmosphere Violet-Pink Haze */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 50% 40%, rgba(192, 132, 252, 0.2) 0%, rgba(244, 114, 182, 0.15) 50%, transparent 80%)",
            }}
          />

          {/* Floating Ethereal Dream Island Left */}
          <motion.div
            animate={{
              y: [-15, 15, -15],
              rotate: [-1, 1, -1],
            }}
            transition={{ repeat: Infinity, duration: 9, ease: "easeInOut" }}
            className="absolute top-1/4 left-10 opacity-60"
          >
            <svg width="180" height="90" viewBox="0 0 180 90" fill="none">
              <path
                d="M 10,40 Q 90,15 170,40 Q 140,75 90,85 Q 40,75 10,40 Z"
                fill="url(#dreamIslandGrad)"
              />
              {/* Ethereal tree */}
              <circle cx="90" cy="24" r="18" fill="#C084FC" opacity="0.6" />
              <defs>
                <linearGradient id="dreamIslandGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#7E22CE" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0.2" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* Dream Mode Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="absolute top-6 right-1/2 translate-x-1/2 px-3.5 py-1.5 rounded-full bg-purple-950/80 border border-purple-400/40 text-purple-200 text-xs font-serif italic shadow-[0_0_20px_rgba(192,132,252,0.5)] flex items-center gap-2 backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-300 animate-spin" style={{ animationDuration: "10s" }} />
            <span>Dream Mode · Lost in the Melody</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
