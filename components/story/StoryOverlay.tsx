"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SongChapter } from "@/data/songs";
import { Sparkles, Eye, EyeOff, Music } from "lucide-react";

interface StoryOverlayProps {
  currentSong: SongChapter;
  totalSongs: number;
}

export const StoryOverlay: React.FC<StoryOverlayProps> = ({ currentSong, totalSongs }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [userToggled, setUserToggled] = useState<boolean>(false);

  // When a new song begins, show the cinematic dedication, then smoothly fade to compact after 8.5 seconds
  useEffect(() => {
    setIsExpanded(true);
    setUserToggled(false);

    const autoFadeTimer = setTimeout(() => {
      if (!userToggled) {
        setIsExpanded(false);
      }
    }, 8500);

    return () => clearTimeout(autoFadeTimer);
  }, [currentSong.id, userToggled]);

  const handleToggle = () => {
    setUserToggled(true);
    setIsExpanded((prev) => !prev);
  };

  return (
    <div className="absolute top-6 left-6 md:top-8 md:left-10 z-20 max-w-lg pointer-events-none select-none">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSong.id}
          initial={{ opacity: 0, y: -12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.98 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="pointer-events-auto"
        >
          {/* Act Badge & Chapter Pill */}
          <div className="flex items-center gap-2.5 mb-2.5">
            <span className="px-3 py-1 rounded-full bg-midnight-950/80 border border-amber-400/35 text-amber-300 text-[11px] md:text-xs font-cinzel tracking-wider uppercase backdrop-blur-md shadow-lg flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-amber-400" />
              {currentSong.actRoman} · {currentSong.actTitle}
            </span>

            <span className="px-2.5 py-1 rounded-full bg-slate-900/70 border border-slate-700/50 text-slate-300 text-xs font-mono backdrop-blur-md">
              {String(currentSong.id).padStart(2, "0")} / {String(totalSongs).padStart(2, "0")}
            </span>

            <button
              onClick={handleToggle}
              className="p-1.5 rounded-full bg-midnight-950/70 hover:bg-midnight-900 border border-amber-400/25 text-slate-300 hover:text-amber-200 transition-colors shadow-md"
              title={isExpanded ? "Hide Dedication" : "Show Dedication"}
            >
              {isExpanded ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            </button>
          </div>

          {/* Cinematic Subtitle Dedication Card */}
          <AnimatePresence>
            {isExpanded ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.96, y: 6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96, y: -6 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="relative p-5 md:p-6 rounded-2xl bg-midnight-950/80 border border-amber-400/25 backdrop-blur-xl shadow-[0_15px_40px_rgba(0,0,0,0.7)] space-y-3"
              >
                {/* Background soft glow */}
                <div
                  className="absolute -top-10 -left-10 w-44 h-44 rounded-full pointer-events-none opacity-20 blur-3xl"
                  style={{ background: currentSong.themeColor.primary }}
                />

                {/* Emotion Headline */}
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                  <span className="text-[11px] uppercase tracking-widest font-semibold text-amber-300/90 font-sans">
                    {currentSong.emotion}
                  </span>
                </div>

                {/* Poetic Dedication Quote */}
                <blockquote className="text-base md:text-lg font-serif italic text-amber-100/95 leading-relaxed pl-3.5 border-l-2 border-amber-400/50 drop-shadow-sm">
                  “{currentSong.quote}”
                </blockquote>

                {/* Song Info Bar */}
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-300">
                  <span className="font-medium text-amber-200 font-serif text-sm flex items-center gap-1.5">
                    <Music className="w-3.5 h-3.5 text-amber-400" />
                    {currentSong.title}
                  </span>
                  <span className="text-slate-400 text-[11px]">
                    {currentSong.movie ? `${currentSong.movie} • ` : ""}
                    {currentSong.artist}
                  </span>
                </div>
              </motion.div>
            ) : (
              <motion.button
                onClick={handleToggle}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-midnight-950/80 border border-amber-400/30 text-amber-200 text-xs backdrop-blur-md shadow-md hover:bg-midnight-900 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping" />
                <span className="font-serif italic truncate max-w-[240px]">
                  “{currentSong.quote.slice(0, 38)}…”
                </span>
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
