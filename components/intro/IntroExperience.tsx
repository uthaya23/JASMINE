"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Sparkles, Heart, Headphones, Compass } from "lucide-react";
import { synthEngine } from "@/utils/synthAudio";

interface IntroExperienceProps {
  onBeginJourney: () => void;
}

export const IntroExperience: React.FC<IntroExperienceProps> = ({ onBeginJourney }) => {
  const [step, setStep] = useState<number>(0);

  useEffect(() => {
    // Step 0: Ambient palace silhouette & stars (0.4s)
    const t0 = setTimeout(() => setStep(1), 400);

    // Step 1: "Some people enter your life quietly." (1.6s)
    const t1 = setTimeout(() => {
      setStep(2);
      synthEngine.playSparkle();
    }, 1600);

    // Step 2: "Then somehow..." (4.2s)
    const t2 = setTimeout(() => setStep(3), 4200);

    // Step 3: "They become difficult not to notice." (6.8s)
    const t3 = setTimeout(() => setStep(4), 6800);

    // Step 4: THE WAY I SEE YOU — Master Luxury Climax (9.8s)
    const t4 = setTimeout(() => {
      setStep(5);
      synthEngine.playMoonChime();
    }, 9800);

    return () => {
      clearTimeout(t0);
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  const handleStart = () => {
    synthEngine.playMoonChime();
    onBeginJourney();
  };

  return (
    <div
      className="fixed inset-0 w-screen h-screen z-50 flex flex-col items-center justify-center bg-midnight-950 text-white overflow-hidden select-none p-4"
      style={{
        backgroundColor: "#020617",
        width: "100vw",
        height: "100vh",
        margin: 0,
        padding: "env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
      }}
    >
      {/* 1. Cinematic Agrabah Midnight Atmospheric Canvas */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/backgrounds/act1_midnight_oasis.jpg"
          alt="Agrabah Midnight Palace"
          fill
          className="object-cover object-center scale-105 transition-transform duration-[12000ms] ease-out opacity-45"
          priority
        />
        {/* Rich Multi-stop Midnight & Royal Violet Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/80 to-midnight-950/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(2,6,23,0.85)_100%)]" />
      </div>

      {/* 2. Floating Golden Stardust & Constellations */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 0.9, 0.4] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[18%] left-[22%] w-2 h-2 rounded-full bg-amber-300 shadow-[0_0_15px_#FDE68A]"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.4, 1.0, 0.5] }}
          transition={{ duration: 4.0, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[28%] right-[20%] w-2.5 h-2.5 rounded-full bg-amber-200 shadow-[0_0_18px_#FEF08A]"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.2, 0.8, 0.3] }}
          transition={{ duration: 3.2, delay: 1.4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[24%] left-[18%] w-1.5 h-1.5 rounded-full bg-sky-300 shadow-[0_0_12px_#38BDF8]"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 0.9, 0.4] }}
          transition={{ duration: 4.5, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[30%] right-[22%] w-2 h-2 rounded-full bg-amber-100 shadow-[0_0_14px_#FDE68A]"
        />

        {/* Ambient Palace Full Moon Glow */}
        <div className="absolute top-10 right-10 md:top-14 md:right-20 w-32 h-32 md:w-44 md:h-44 rounded-full bg-gradient-to-tr from-amber-400/20 via-yellow-200/25 to-amber-100/35 blur-3xl pointer-events-none" />
      </div>

      {/* 3. Center Narrative Sequence */}
      <div className="relative z-10 max-w-xl w-full text-center flex flex-col items-center justify-center min-h-[460px] px-4">
        <AnimatePresence mode="wait">
          {/* STEP 2: Line 1 */}
          {step === 2 && (
            <motion.div
              key="quote1"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="space-y-3"
            >
              <div className="flex items-center justify-center gap-2 text-amber-400 text-xs tracking-[0.25em] uppercase font-cinzel">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Chapter 01 · Prelude</span>
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <p className="text-2xl md:text-3xl font-serif italic text-amber-100/95 leading-relaxed px-4 drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
                “Some people enter your life quietly.”
              </p>
            </motion.div>
          )}

          {/* STEP 3: Line 2 */}
          {step === 3 && (
            <motion.div
              key="quote2"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="space-y-2"
            >
              <div className="flex items-center justify-center gap-2 text-amber-400 text-xs tracking-[0.25em] uppercase font-cinzel">
                <span>✦ ✦ ✦</span>
              </div>
              <p className="text-2xl md:text-3xl font-serif italic text-amber-200/95 leading-relaxed px-4 drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
                “Then somehow…”
              </p>
            </motion.div>
          )}

          {/* STEP 4: Line 3 with Two People Meeting Cutout */}
          {step === 4 && (
            <motion.div
              key="quote3"
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="space-y-4 flex flex-col items-center"
            >
              <div className="relative group">
                <div
                  className="absolute -inset-6 rounded-full pointer-events-none opacity-60"
                  style={{
                    background: "radial-gradient(ellipse at center, rgba(168, 85, 247, 0.45) 0%, rgba(56, 189, 248, 0.25) 50%, transparent 75%)",
                    filter: "blur(22px)",
                  }}
                />
                <div className="relative w-40 md:w-52 aspect-[736/1125] drop-shadow-[0_15px_30px_rgba(0,0,0,0.8)]">
                  <Image
                    src="/images/two_people_cutout.png"
                    alt="Two people beneath the stars"
                    width={400}
                    height={611}
                    className="w-full h-full object-contain"
                    priority
                  />
                </div>
              </div>

              <p className="text-xl md:text-2xl font-serif italic text-amber-100/95 leading-relaxed px-4 drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)]">
                “…they become difficult not to notice.”
              </p>
            </motion.div>
          )}

          {/* STEP 5: MASTER DEDICATION SCREEN WITH ALADDIN EXTENDING HAND */}
          {step >= 5 && (
            <motion.div
              key="heroTitle"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.0, ease: "easeOut" }}
              className="flex flex-col items-center gap-4 w-full"
            >
              {/* Ornate Luxury Framed Aladdin Character Card (do_you_trust_me.jpg) */}
              <div className="relative group">
                {/* 24k Gold Pulsing Backlight Halo */}
                <div
                  className="absolute -inset-4 rounded-3xl pointer-events-none opacity-70 group-hover:opacity-100 transition-opacity duration-700"
                  style={{
                    background: "radial-gradient(circle, rgba(245, 158, 11, 0.5) 0%, rgba(56, 189, 248, 0.25) 50%, transparent 75%)",
                    filter: "blur(22px)",
                  }}
                />

                {/* Arched Aladdin Card */}
                <div className="relative w-36 md:w-48 aspect-[3/4] rounded-2xl overflow-hidden border-2 border-amber-400/55 shadow-[0_0_40px_rgba(245,158,11,0.55)] backdrop-blur-xl bg-midnight-950/50">
                  <Image
                    src="/images/do_you_trust_me.jpg"
                    alt="Aladdin: Do you trust me?"
                    width={400}
                    height={530}
                    className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/70 via-transparent to-cyan-400/10 pointer-events-none" />
                </div>
              </div>

              {/* Master Title & Subtitles */}
              <div className="space-y-1.5 text-center">
                <h1 className="text-3xl md:text-5xl font-cinzel font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-200 drop-shadow-[0_0_35px_rgba(245,158,11,0.7)]">
                  THE WAY I SEE YOU
                </h1>
                <p className="text-sm md:text-base text-amber-100/90 font-serif italic tracking-wide">
                  “10 songs · 10 little feelings of admiration”
                </p>
              </div>

              {/* Dedication Tag */}
              <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-midnight-900/90 border border-amber-400/40 text-amber-200 text-xs md:text-sm font-serif shadow-lg backdrop-blur-md">
                <span>For Jasmine</span>
                <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400 animate-pulse" />
              </div>

              {/* Royal Shimmering Call-To-Action Button */}
              <div className="pt-2 flex flex-col items-center gap-2.5 w-full">
                <button
                  onClick={handleStart}
                  className="group relative inline-flex items-center justify-center gap-3 px-9 py-4 min-h-[52px] rounded-full bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 text-midnight-950 font-bold text-base md:text-lg shadow-[0_0_40px_rgba(245,158,11,0.7)] hover:shadow-[0_0_60px_rgba(245,158,11,0.95)] hover:scale-105 active:scale-95 transition-all duration-300"
                >
                  <Compass className="w-5 h-5 text-midnight-950 group-hover:rotate-45 transition-transform" />
                  <span className="font-sans tracking-wide">BEGIN THE JOURNEY</span>
                  <Sparkles className="w-5 h-5 text-midnight-950 group-hover:scale-125 transition-transform" />
                  <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-400 opacity-40 group-hover:opacity-80 blur transition-opacity" />
                </button>

                {/* Headphone Audio Recommendation Note */}
                <div className="flex items-center gap-1.5 text-[11px] md:text-xs text-slate-400 font-sans tracking-wide">
                  <Headphones className="w-3.5 h-3.5 text-amber-400/80" />
                  <span>Best experienced with headphones & sound turned on</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Quick Skip button */}
      {step < 5 && (
        <button
          onClick={handleStart}
          className="absolute bottom-8 px-4 py-2 min-h-[44px] rounded-full bg-midnight-900/80 border border-amber-400/35 text-amber-200 text-xs font-serif hover:bg-amber-500/25 hover:border-amber-400/60 transition-all duration-300 uppercase tracking-widest shadow-lg flex items-center gap-2"
        >
          <span>Skip Intro</span>
          <span className="text-amber-400">→</span>
        </button>
      )}
    </div>
  );
};
