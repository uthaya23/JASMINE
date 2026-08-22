"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Volume2,
  VolumeX,
  ListMusic,
  Maximize2,
  Minimize2,
  Shuffle,
  Repeat,
  Repeat1,
  Sparkles,
  Music,
  ChevronUp,
} from "lucide-react";
import { SongChapter } from "@/data/songs";
import { ProgressBar } from "./ProgressBar";
import { VolumeSlider } from "./VolumeSlider";
import { AudioVisualizer } from "./AudioVisualizer";

interface MusicPlayerProps {
  currentSong: SongChapter;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  isMuted: boolean;
  isShuffle: boolean;
  repeatMode: "off" | "all" | "one";
  frequencyData: Uint8Array;
  isUsingSynth: boolean;
  isFullscreen: boolean;
  onTogglePlay: () => void;
  onNextTrack: () => void;
  onPrevTrack: () => void;
  onSeek: (time: number) => void;
  onVolumeChange: (volume: number) => void;
  onToggleMute: () => void;
  onToggleShuffle: () => void;
  onCycleRepeat: () => void;
  onTogglePlaylist: () => void;
  onToggleFullscreen: () => void;
  onOpenShortcuts: () => void;
  onOpenAudioDropzone: () => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  currentSong,
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  isShuffle,
  repeatMode,
  frequencyData,
  isUsingSynth,
  isFullscreen,
  onTogglePlay,
  onNextTrack,
  onPrevTrack,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onToggleShuffle,
  onCycleRepeat,
  onTogglePlaylist,
  onToggleFullscreen,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(true);
  const [showVolume, setShowVolume] = useState<boolean>(false);
  const inactivityTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-minimize after 4.5s of no interaction so the fantasy film remains primary
  const resetInactivity = () => {
    setIsExpanded(true);
    if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
    inactivityTimerRef.current = setTimeout(() => {
      setIsExpanded(false);
    }, 4500);
  };

  useEffect(() => {
    resetInactivity();
    return () => {
      if (inactivityTimerRef.current) clearTimeout(inactivityTimerRef.current);
    };
  }, [currentSong.id, isPlaying]);

  return (
    <div
      onMouseEnter={resetInactivity}
      onClick={resetInactivity}
      onTouchStart={resetInactivity}
      className="fixed bottom-2 inset-x-2 md:bottom-4 md:inset-x-12 z-40 select-none flex justify-center pointer-events-none"
      style={{
        paddingBottom: "max(0.5rem, env(safe-area-inset-bottom))",
      }}
    >
      <AnimatePresence mode="wait">
        {isExpanded ? (
          <motion.div
            key="expandedPlayer"
            initial={{ y: 20, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="pointer-events-auto w-full max-w-2xl relative rounded-2xl bg-midnight-950/75 backdrop-blur-2xl border border-amber-400/25 shadow-[0_12px_45px_rgba(0,0,0,0.8)] px-4 py-2.5 flex flex-col gap-1.5 overflow-hidden group"
          >
            {/* Ambient Backlight Glow */}
            <div
              className="absolute -inset-1 opacity-25 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(245, 158, 11, 0.4) 0%, rgba(56, 189, 248, 0.4) 50%, rgba(245, 158, 11, 0.4) 100%)",
                filter: "blur(12px)",
              }}
            />

            {/* Scrubber Bar */}
            <div className="w-full relative z-10 -mt-1">
              <ProgressBar
                currentTime={currentTime}
                duration={duration}
                onSeek={onSeek}
                accentColor={currentSong.themeColor.accent}
              />
            </div>

            {/* Controls Row */}
            <div className="relative z-10 flex items-center justify-between gap-2 md:gap-4">
              {/* Left: Song Info */}
              <div className="flex items-center gap-2.5 min-w-0 max-w-[34%] md:max-w-[36%]">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-amber-500/20 to-cyan-500/20 border border-amber-400/30 flex items-center justify-center shrink-0 shadow-sm">
                  <Music className="w-4 h-4 text-amber-300" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-amber-400 font-cinzel font-semibold tracking-wider uppercase shrink-0">
                      {String(currentSong.id).padStart(2, "0")} / 10
                    </span>
                    <span className="text-[10px] text-slate-400 truncate hidden sm:inline">
                      · {currentSong.shortEmotion}
                    </span>
                  </div>
                  <h4 className="text-xs md:text-sm font-semibold text-white truncate tracking-wide">
                    {currentSong.title}
                  </h4>
                  <p className="text-[10px] text-slate-300 truncate hidden md:block">{currentSong.artist}</p>
                </div>
              </div>

              {/* Center: Playback Controls */}
              <div className="flex items-center gap-1.5 md:gap-3 shrink-0">
                {/* Prev Track */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onPrevTrack();
                  }}
                  className="p-2 min-h-[44px] min-w-[44px] text-slate-300 hover:text-amber-300 active:scale-95 transition-all flex items-center justify-center"
                  title="Previous (Left Arrow)"
                >
                  <SkipBack className="w-4 h-4 md:w-5 md:h-5" />
                </button>

                {/* Play / Pause Golden Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onTogglePlay();
                  }}
                  className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-gradient-to-tr from-amber-500 to-amber-400 text-midnight-950 flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.6)] hover:shadow-[0_0_30px_rgba(245,158,11,0.9)] hover:scale-105 active:scale-95 transition-all"
                  title={isPlaying ? "Pause (Space)" : "Play (Space)"}
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 md:w-5 md:h-5 fill-midnight-950" />
                  ) : (
                    <Play className="w-4 h-4 md:w-5 md:h-5 fill-midnight-950 translate-x-0.5" />
                  )}
                </button>

                {/* Next Track */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onNextTrack();
                  }}
                  className="p-2 min-h-[44px] min-w-[44px] text-slate-300 hover:text-amber-300 active:scale-95 transition-all flex items-center justify-center"
                  title="Next (Right Arrow)"
                >
                  <SkipForward className="w-4 h-4 md:w-5 md:h-5" />
                </button>
              </div>

              {/* Right: Actions */}
              <div className="flex items-center gap-1.5 md:gap-2.5 shrink-0">
                {/* Visualizer on Desktop */}
                <div className="hidden lg:block w-20 h-5">
                  <AudioVisualizer frequencyData={frequencyData} isPlaying={isPlaying} />
                </div>

                {/* Volume Popover */}
                <div className="relative hidden sm:block">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleMute();
                    }}
                    onMouseEnter={() => setShowVolume(true)}
                    className="p-2 text-slate-300 hover:text-amber-300 transition-colors"
                    title="Volume"
                  >
                    {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>

                  {showVolume && (
                    <div
                      onMouseLeave={() => setShowVolume(false)}
                      className="absolute bottom-full right-0 mb-2 p-2.5 rounded-xl bg-midnight-950/95 border border-amber-400/30 backdrop-blur-xl shadow-xl z-50"
                    >
                      <VolumeSlider
                        volume={volume}
                        isMuted={isMuted}
                        onVolumeChange={onVolumeChange}
                        onToggleMute={onToggleMute}
                        accentColor={currentSong.themeColor.accent}
                      />
                    </div>
                  )}
                </div>

                {/* Chapter Playlist Drawer Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onTogglePlaylist();
                  }}
                  className="flex items-center gap-1.5 px-3 py-1.5 min-h-[40px] rounded-full bg-amber-500/20 border border-amber-400/35 text-amber-200 hover:bg-amber-500/30 hover:border-amber-400/60 transition-all text-xs font-serif shadow-sm"
                  title="Chapters (P)"
                >
                  <ListMusic className="w-3.5 h-3.5 text-amber-300" />
                  <span className="font-sans font-medium">10 Songs</span>
                </button>

                {/* Fullscreen Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFullscreen();
                  }}
                  className="p-2 text-slate-400 hover:text-slate-200 transition-colors hidden md:block"
                  title="Fullscreen (F)"
                >
                  {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Sleek Compact Minimized Pill (Fantasy World Stays Clear) */
          <motion.button
            key="minimizedPlayer"
            initial={{ y: 20, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 0.9, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.95 }}
            whileHover={{ scale: 1.04, opacity: 1 }}
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(true);
            }}
            className="pointer-events-auto flex items-center gap-3 px-4 py-2 rounded-full bg-midnight-950/80 border border-amber-400/30 text-amber-200 text-xs backdrop-blur-2xl shadow-[0_8px_30px_rgba(0,0,0,0.7)]"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span className="font-medium text-white tracking-wide">
                {String(currentSong.id).padStart(2, "0")} · {currentSong.title}
              </span>
            </div>

            <div
              onClick={(e) => {
                e.stopPropagation();
                onTogglePlay();
              }}
              className="p-1 rounded-full bg-amber-500/20 text-amber-300 hover:bg-amber-500/40 transition-colors"
            >
              {isPlaying ? <Pause className="w-3 h-3 fill-amber-300" /> : <Play className="w-3 h-3 fill-amber-300" />}
            </div>

            <ChevronUp className="w-3.5 h-3.5 text-slate-400" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};
