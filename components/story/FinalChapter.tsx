"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, RotateCcw, ListMusic, ChevronRight, ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { synthEngine } from "@/utils/synthAudio";

interface FinalChapterProps {
  onReplay: () => void;
  onExploreChapters?: () => void;
}

const FINALE_STEPS = [
  {
    step: 1,
    badge: "10 / 10 · Dedication",
    text: "“I don't know when it happened. I only know that meeting you made these days a little more beautiful.”",
    subtext: null,
    durationMs: 7500,
  },
  {
    step: 2,
    badge: "A Quiet Thought",
    text: "“I don't know what tomorrow will write.”",
    subtext: "And that's okay.",
    durationMs: 6500,
  },
  {
    step: 3,
    badge: "No Rush",
    text: "“And I don't want to rush the story.”",
    subtext: "Every conversation is enough on its own.",
    durationMs: 6500,
  },
  {
    step: 4,
    badge: "The Intention",
    text: "“I just wanted you to see yourself…”",
    subtext: "“…the way I see you.”",
    durationMs: 7000,
  },
  {
    step: 5,
    badge: "Who You Are",
    text: "Beautiful. Special.",
    subtext: "“And worth a little music.”",
    durationMs: 7000,
  },
];

export const FinalChapter: React.FC<FinalChapterProps> = ({ onReplay, onExploreChapters }) => {
  // Current step: 0 = initial fade in, 1..5 = reading thoughts, 6 = Final Tribute Card
  const [step, setStep] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Initial entry trigger
  useEffect(() => {
    const entryTimer = setTimeout(() => {
      setStep(1);
      synthEngine.playSparkle();
    }, 1000);
    return () => clearTimeout(entryTimer);
  }, []);

  // Sequential pacing with plenty of reading time (6.5s - 7.5s)
  useEffect(() => {
    if (step === 0 || step >= 6 || isPaused) return;

    const currentStepConfig = FINALE_STEPS.find((s) => s.step === step);
    const duration = currentStepConfig ? currentStepConfig.durationMs : 7000;

    timerRef.current = setTimeout(() => {
      setStep((prev) => {
        const next = prev + 1;
        if (next === 4 || next === 6) {
          synthEngine.playMoonChime();
        }
        return next;
      });
    }, duration);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [step, isPaused]);

  // Manual Next / Prev navigation for comfortable reader pacing
  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (timerRef.current) clearTimeout(timerRef.current);
    setStep((prev) => {
      const next = Math.min(prev + 1, 6);
      if (next === 4 || next === 6) {
        synthEngine.playMoonChime();
      }
      return next;
    });
  };

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (timerRef.current) clearTimeout(timerRef.current);
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleReplayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    synthEngine.playSparkle();
    onReplay();
  };

  return (
    <div
      onClick={handleNext}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-midnight-950 text-white overflow-hidden select-none cursor-pointer p-4"
      style={{
        backgroundColor: "#020617",
      }}
    >
      {/* 1. Ambient Background Layer */}
      <div className="absolute inset-0 pointer-events-none">
        <Image
          src="/images/backgrounds/act5_sunrise_dawn.jpg"
          alt="Sunrise Fairytale Sky"
          fill
          className="object-cover opacity-30"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/80 to-midnight-950/85" />
      </div>

      {/* 2. Reading Progress Dots & Controls (Steps 1 to 5) */}
      {step >= 1 && step < 6 && (
        <div
          className="absolute top-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 px-4 py-2 rounded-full bg-midnight-900/90 border border-amber-400/30 backdrop-blur-md shadow-lg"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <button
                key={i}
                onClick={() => setStep(i)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  step === i
                    ? "w-6 bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.8)]"
                    : i < step
                    ? "w-2 bg-amber-400/60"
                    : "w-2 bg-slate-700/60"
                }`}
                title={`Thought ${i} of 5`}
              />
            ))}
          </div>

          <span className="text-[11px] font-sans text-amber-200/80 tracking-wider pl-1">
            Tap to continue →
          </span>
        </div>
      )}

      {/* 3. Cinematic Sequential Reading Cards (Steps 1 to 5) */}
      <div className="relative z-10 max-w-xl text-center flex flex-col items-center justify-center min-h-[440px] px-4 space-y-6">
        <AnimatePresence mode="wait">
          {/* Step 1 */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-3"
            >
              <span className="px-3.5 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-mono border border-amber-400/35">
                10 / 10 · Dedication
              </span>
              <p className="text-xl md:text-2xl font-serif italic text-amber-100/95 leading-relaxed pt-2">
                “I don't know when it happened. I only know that meeting you made these days a little more beautiful.”
              </p>
            </motion.div>
          )}

          {/* Step 2 */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-2"
            >
              <p className="text-2xl md:text-3xl font-serif italic text-amber-200/95 leading-relaxed">
                “I don't know what tomorrow will write.”
              </p>
              <p className="text-sm font-sans tracking-wide text-slate-400">
                And that is okay.
              </p>
            </motion.div>
          )}

          {/* Step 3 */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-2"
            >
              <p className="text-2xl md:text-3xl font-serif italic text-amber-300/95 leading-relaxed">
                “And I don't want to rush the story.”
              </p>
              <p className="text-sm font-sans tracking-wide text-slate-400">
                Every conversation is enough on its own.
              </p>
            </motion.div>
          )}

          {/* Step 4 */}
          {step === 4 && (
            <motion.div
              key="step4"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.98 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-3"
            >
              <p className="text-xl md:text-2xl font-serif italic text-slate-300 leading-relaxed">
                “I just wanted you to see yourself…”
              </p>
              <p className="text-2xl md:text-4xl font-serif italic text-amber-100 font-semibold drop-shadow-md">
                “…the way I see you.”
              </p>
            </motion.div>
          )}

          {/* Step 5 */}
          {step === 5 && (
            <motion.div
              key="step5"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.02, y: -16 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-3"
            >
              <h3 className="text-3xl md:text-5xl font-cinzel font-bold text-amber-200 drop-shadow-[0_0_30px_rgba(245,158,11,0.6)]">
                Beautiful.
              </h3>
              <h3 className="text-3xl md:text-5xl font-cinzel font-bold text-amber-300 drop-shadow-[0_0_30px_rgba(245,158,11,0.6)]">
                Special.
              </h3>
              <p className="text-lg md:text-xl font-serif italic text-amber-100/90 pt-1">
                “And worth a little music.”
              </p>
            </motion.div>
          )}

          {/* Step 6: Master Finale Tribute Screen (Properly Proportioned, Zero Zoom Distortion) */}
          {step >= 6 && (
            <motion.div
              key="finalTribute"
              initial={{ opacity: 0, scale: 0.94, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.0, ease: "easeOut" }}
              className="flex flex-col items-center gap-4 cursor-default w-full max-w-md mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Ornate Gold Framed Carpet Couple Card (Clean Aspect Ratio, Full Picture Visible) */}
              <div className="relative group w-full">
                {/* Gold Glow Halo */}
                <div
                  className="absolute -inset-2 rounded-3xl pointer-events-none opacity-60"
                  style={{
                    background: "radial-gradient(circle, rgba(245, 158, 11, 0.4) 0%, rgba(56, 189, 248, 0.2) 50%, transparent 75%)",
                    filter: "blur(18px)",
                  }}
                />

                {/* Framed Card */}
                <div className="relative w-full aspect-[16/11] rounded-2xl overflow-hidden border-2 border-amber-400/50 shadow-[0_0_40px_rgba(245,158,11,0.4)] backdrop-blur-xl bg-midnight-950">
                  <Image
                    src="/images/finale_magic_carpet_balcony.jpg"
                    alt="Prince Ali and Princess Jasmine on Magic Carpet beneath the Moon"
                    fill
                    className="w-full h-full object-cover object-center"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/80 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>

              {/* Header Badge */}
              <div className="flex items-center gap-2 text-amber-300 text-xs tracking-[0.25em] uppercase font-cinzel pt-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>A MUSICAL DEDICATION</span>
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              </div>

              {/* Title */}
              <h2 className="text-3xl md:text-5xl font-cinzel font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-amber-300 to-amber-200 drop-shadow-[0_0_35px_rgba(245,158,11,0.6)]">
                FOR JASMINE 💛
              </h2>

              {/* Poetic Subtitle */}
              <p className="text-sm md:text-base font-serif italic text-slate-200 max-w-sm text-center">
                “Maybe this is only the first page.”
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
                {/* Replay Journey */}
                <button
                  onClick={handleReplayClick}
                  className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 min-h-[48px] rounded-full bg-gradient-to-r from-amber-500 to-amber-600 text-midnight-950 font-bold text-sm shadow-[0_0_30px_rgba(245,158,11,0.6)] hover:shadow-[0_0_50px_rgba(245,158,11,0.9)] hover:scale-105 active:scale-95 transition-all duration-300 w-full sm:w-auto"
                >
                  <RotateCcw className="w-4 h-4 text-midnight-950 group-hover:-rotate-45 transition-transform" />
                  <span className="font-sans tracking-wide">REPLAY JOURNEY</span>
                </button>

                <Link
                  href="/chapter-ii"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-gradient-to-r from-cyan-200 to-sky-300 text-slate-950 text-sm font-bold tracking-wide shadow-[0_0_25px_rgba(103,232,249,0.25)] hover:shadow-[0_0_40px_rgba(103,232,249,0.45)] hover:scale-105 transition-all w-full sm:w-auto"
                >
                  BEGIN CHAPTER II <ChevronRight className="w-4 h-4" />
                </Link>

                {/* Explore 10 Songs */}
                {onExploreChapters && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onExploreChapters();
                    }}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 min-h-[48px] rounded-full bg-midnight-900/90 border border-amber-400/40 text-amber-200 text-sm font-serif hover:bg-amber-500/20 hover:border-amber-400/70 transition-all shadow-md w-full sm:w-auto"
                  >
                    <ListMusic className="w-4 h-4 text-amber-400" />
                    <span>EXPLORE THE 10 SONGS</span>
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
