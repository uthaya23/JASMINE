"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { WorldState } from "@/types/world";

interface DivineLovePrologueProps {
  world: WorldState;
}

export const DivineLovePrologue: React.FC<DivineLovePrologueProps> = ({ world }) => {
  const { mousePos, audio, isReducedMotion } = world;
  const auraGlow = audio.smoothedBass * 18;

  return (
    <div className="absolute inset-0 z-[6] flex items-center justify-center pointer-events-none p-4 md:p-8">
      {/* Background Sacred Celestial Artwork Container */}
      <motion.div
        animate={{
          scale: [1, 1.02, 1],
          y: isReducedMotion ? 0 : mousePos.normalizedY * 8,
          x: isReducedMotion ? 0 : mousePos.normalizedX * 10,
        }}
        transition={{
          scale: { repeat: Infinity, duration: 8, ease: "easeInOut" },
          type: "spring",
          damping: 40,
        }}
        className="relative w-full max-w-4xl rounded-3xl overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.9)] border border-amber-400/40 backdrop-blur-xl"
      >
        {/* Divine Aura Glow */}
        <div
          className="absolute -inset-4 bg-gradient-to-r from-amber-500/30 via-purple-500/30 to-pink-500/30 blur-2xl pointer-events-none"
          style={{ opacity: 0.8 + auraGlow * 0.02 }}
        />

        {/* High Definition Artwork */}
        <div className="relative aspect-[16/9] w-full">
          <Image
            src="/images/divine_lotus_celestial.jpg"
            alt="Celestial Divine Love - Sacred Lotus and Temple Silhouette"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/40 to-transparent" />
        </div>

        {/* Sacred Epigraph Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-6 md:p-10 text-center flex flex-col items-center justify-end bg-gradient-to-t from-midnight-950 via-midnight-950/80 to-transparent">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="space-y-4 max-w-2xl"
          >
            {/* Sacred Couples Badges */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs md:text-sm font-serif">
              <div className="px-4 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-200">
                <span className="font-semibold text-amber-300">RADHA & KRISHNA</span> — “Love beyond possession.”
              </div>
              <div className="px-4 py-1.5 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-200">
                <span className="font-semibold text-purple-300">SHIVA & PARVATI</span> — “Love beyond separation.”
              </div>
            </div>

            {/* Main Epigraph */}
            <p className="text-base md:text-lg font-serif italic text-amber-100/90 leading-relaxed">
              “Some love stories became eternal because they were more than two people finding each other.”
            </p>

            <div className="flex items-center justify-center gap-2 text-amber-400/70 text-xs tracking-widest uppercase">
              <span>✦</span>
              <span>Act III · Sacred Devotion</span>
              <span>✦</span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};
