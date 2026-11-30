"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Sparkles, Heart, Headphones, Compass } from "lucide-react";
import { synthEngine } from "@/utils/synthAudio";

interface IntroExperienceProps {
  onBeginJourney: () => void;
}

export const IntroExperience: React.FC<IntroExperienceProps> = ({ onBeginJourney }) => {
  const [step, setStep] = useState<number>(1);

  // Timed narrative progression
  useEffect(() => {
    // Step 1: Dark night (0s)
    // Step 2: "Some people enter your life quietly." (1.5s)
    const t1 = setTimeout(() => {
      setStep(2);
      synthEngine.playSparkle();
    }, 1500);

    // Step 3: "Then somehow..." (4.5s)
    const t2 = setTimeout(() => {
      setStep(3);
    }, 4500);

    // Step 4: Two people meeting under the stars (7.5s)
    const t3 = setTimeout(() => {
      setStep(4);
      synthEngine.playMoonChime();
    }, 7500);

    // Step 5: Final Title card with "BEGIN THE JOURNEY" (11.0s)
    const t4 = setTimeout(() => {
      setStep(5);
    }, 11000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  const handleStart = () => {
    synthEngine.playSparkle();
    onBeginJourney();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-midnight-950 text-white overflow-hidden select-none p-4"
      style={{
        backgroundColor: "#020617",
        width: "100vw",
        height: "100vh",
        margin: 0,
        paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
      }}
    >
      {/* 1. Cinematic Agrabah Midnight Horizon Background with Soft Vignette */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/backgrounds/act1_midnight_oasis.jpg"
          alt="Agrabah Midnight Fairytale Sky"
          fill
          priority
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/75 to-midnight-950/80" />
      </div>

      {/* 2. Delicate Celestial Starlight Sparkles */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 0.9, 0.3] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[18%] left-[22%] w-2 h-2 rounded-full bg-amber-200 shadow-[0_0_15px_#FDE68A]"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 4.0, delay: 1, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[28%] right-[25%] w-2.5 h-2.5 rounded-full bg-yellow-100 shadow-[0_0_18px_#FEF08A]"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.1, 0.7, 0.2] }}
          transition={{ duration: 3.2, delay: 0.8, repeat: Infinity, ease: "easeInOut" }}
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
                <span>A Story In 10 Songs</span>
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

                <Link
                  href="/chapter-ii"
                  className="inline-flex items-center justify-center gap-2 px-6 py-2.5 min-h-[44px] rounded-full border border-cyan-300/35 bg-slate-950/55 text-cyan-100/90 text-xs md:text-sm font-semibold tracking-[0.12em] hover:bg-cyan-300/10 hover:border-cyan-200/60 transition-all duration-300"
                >
                  CONTINUE TO CHAPTER II <span aria-hidden="true">→</span>
                </Link>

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

      {/* Quick Skip button — Elevated comfortably on mobile with safe-area spacing */}
      {step < 5 && (
        <div className="absolute bottom-14 md:bottom-8 z-30 flex justify-center w-full pointer-events-auto">
          <button
            onClick={handleStart}
            className="px-5 py-2.5 min-h-[44px] rounded-full bg-midnight-900/90 border border-amber-400/40 text-amber-200 text-xs font-serif hover:bg-amber-500/25 hover:border-amber-400/70 transition-all duration-300 uppercase tracking-widest shadow-[0_4px_20px_rgba(0,0,0,0.8)] flex items-center gap-2"
          >
            <span>Skip Intro</span>
            <span className="text-amber-400 font-bold">→</span>
          </button>
        </div>
      )}
    </div>
  );
};
