"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Heart } from "lucide-react";
import { synthEngine } from "@/utils/synthAudio";

interface CinematicSongIntroProps {
  onComplete: () => void;
}

export const CinematicSongIntro: React.FC<CinematicSongIntroProps> = ({ onComplete }) => {
  const [phase, setPhase] = useState<number>(0);

  useEffect(() => {
    // Phase 0: Dark screen with distant stars (0s)
    // Phase 1: Moon & Lamp glow appear (0.6s)
    const t1 = setTimeout(() => {
      setPhase(1);
      synthEngine.playSparkle();
    }, 600);

    // Phase 2: Title "THE WAY I SEE YOU" (1.5s)
    const t2 = setTimeout(() => {
      setPhase(2);
    }, 1500);

    // Phase 3: "Pehli Dafa" First Notice (2.6s)
    const t3 = setTimeout(() => {
      setPhase(3);
      synthEngine.playMoonChime();
    }, 2600);

    // Phase 4: Fade out and start Song 1 (3.8s)
    const t4 = setTimeout(() => {
      setPhase(4);
    }, 3800);

    // Complete (4.2s)
    const t5 = setTimeout(() => {
      onComplete();
    }, 4200);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase < 4 && (
        <motion.div
          key="cinematicIntroOverlay"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-midnight-950 text-white overflow-hidden select-none pointer-events-none p-4"
          style={{
            backgroundColor: "#020617",
            width: "100vw",
            height: "100vh",
            margin: 0,
            padding: "env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)",
          }}
        >
          {/* 1. A FEW STARS APPEARING IN THE DARKNESS */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 0.8, 0.5, 0.9], scale: [0, 1, 0.9, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[22%] left-[28%] w-2 h-2 rounded-full bg-amber-200 shadow-[0_0_12px_#FDE68A]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 0.9, 0.6, 1], scale: [0, 1, 0.8, 1] }}
              transition={{ duration: 2.4, delay: 0.3, repeat: Infinity, ease: "easeInOut" }}
              className="absolute top-[35%] right-[25%] w-2.5 h-2.5 rounded-full bg-amber-100 shadow-[0_0_15px_#FEF08A]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: [0, 0.7, 0.4, 0.8], scale: [0, 1, 0.9, 1] }}
              transition={{ duration: 1.8, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-[30%] left-[32%] w-1.5 h-1.5 rounded-full bg-sky-200 shadow-[0_0_10px_#38BDF8]"
            />
          </div>

          {/* 2. MOON SLOWLY APPEARING */}
          <AnimatePresence>
            {phase >= 1 && (
              <motion.div
                key="cinematicMoon"
                initial={{ opacity: 0, scale: 0.75, y: -20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="absolute top-10 md:top-16 right-8 md:right-24 flex flex-col items-center"
              >
                <div
                  className="relative w-16 h-16 md:w-24 md:h-24 rounded-full pointer-events-none"
                  style={{
                    background: "radial-gradient(circle at 35% 35%, #FFFBEB 0%, #FDE68A 50%, #F59E0B 100%)",
                    boxShadow: "0 0 35px rgba(253, 230, 138, 0.6), 0 0 70px rgba(245, 158, 11, 0.3)",
                  }}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* 3. SMALL GLOW FROM THE MAGIC LAMP */}
          <AnimatePresence>
            {phase >= 1 && (
              <motion.div
                key="cinematicLamp"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.0, ease: "easeOut" }}
                className="absolute bottom-16 md:bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center"
              >
                <div
                  className="w-32 h-32 rounded-full pointer-events-none animate-pulse"
                  style={{
                    background: "radial-gradient(circle, rgba(245, 158, 11, 0.45) 0%, rgba(251, 191, 36, 0.2) 45%, transparent 70%)",
                    filter: "blur(18px)",
                  }}
                />
                <div className="absolute top-8">
                  <svg width="40" height="26" viewBox="0 0 100 65" fill="none" className="drop-shadow-[0_0_18px_#F59E0B]">
                    <ellipse cx="50" cy="58" rx="22" ry="5" fill="#F59E0B" />
                    <path d="M 28,48 C 22,40 25,32 38,30 C 50,28 72,28 80,38 C 84,44 76,52 62,52 C 48,52 34,52 28,48 Z" fill="#F59E0B" />
                    <path d="M 32,34 C 20,32 14,24 16,28 C 18,32 26,42 34,44 Z" fill="#FEF08A" />
                    <circle cx="20" cy="6" r="3" fill="#FEF08A" className="animate-ping" />
                  </svg>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* 4. CENTER TYPOGRAPHY SEQUENCE */}
          <div className="relative z-10 text-center flex flex-col items-center justify-center px-6 max-w-lg">
            <AnimatePresence mode="wait">
              {/* Title: THE WAY I SEE YOU */}
              {phase === 2 && (
                <motion.div
                  key="theWayISeeYouTitle"
                  initial={{ opacity: 0, scale: 0.88, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 1.05, y: -15 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="flex items-center gap-2 text-amber-300 text-[11px] md:text-xs tracking-[0.25em] uppercase font-cinzel">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>Dedicated to Jasmine</span>
                    <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                  </div>
                  <h1 className="text-3xl md:text-5xl font-cinzel font-bold tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-100 drop-shadow-[0_0_35px_rgba(245,158,11,0.6)]">
                    THE WAY I SEE YOU
                  </h1>
                </motion.div>
              )}

              {/* Pehli Dafa — First Notice */}
              {phase === 3 && (
                <motion.div
                  key="pehliDafaIntro"
                  initial={{ opacity: 0, scale: 0.9, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className="px-4 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-cinzel tracking-[0.25em] uppercase shadow-lg">
                    10 Songs · 10 Little Feelings
                  </div>
                  <h2 className="text-3xl md:text-5xl font-cinzel font-bold text-amber-100 drop-shadow-[0_0_25px_rgba(253,230,138,0.5)] pt-1">
                    Pehli Dafa
                  </h2>
                  <p className="text-xs md:text-sm text-slate-200 font-serif italic pt-1 max-w-sm">
                    “Maybe it was just a moment. But something about you made me notice.”
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
