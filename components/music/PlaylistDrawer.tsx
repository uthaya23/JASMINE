"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Sparkles, Play, Heart, Sunrise, Music } from "lucide-react";
import { SONGS_DATA } from "@/data/songs";
import { CustomTrackMap } from "@/hooks/useAudioPlayer";

interface PlaylistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentSongIndex: number;
  onSelectTrack: (index: number) => void;
  isPlaying: boolean;
  customTracks: CustomTrackMap;
  onOpenFinale: () => void;
}

export const PlaylistDrawer: React.FC<PlaylistDrawerProps> = ({
  isOpen,
  onClose,
  currentSongIndex,
  onSelectTrack,
  isPlaying,
  customTracks,
  onOpenFinale,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* 1. Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />

          {/* 2. Responsive Sheet / Drawer (Smooth slide-in) */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 40 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-0 inset-x-0 md:top-0 md:bottom-0 md:left-auto md:right-0 md:w-full md:max-w-md z-50 max-h-[88vh] md:max-h-full bg-midnight-950/95 border-t md:border-t-0 md:border-l border-amber-400/25 rounded-t-3xl md:rounded-none backdrop-blur-xl shadow-2xl flex flex-col select-none overflow-hidden"
            style={{
              paddingBottom: "max(1rem, env(safe-area-inset-bottom))",
            }}
          >
            {/* Mobile Drag Indicator Bar */}
            <div className="w-12 h-1.5 bg-slate-700/70 rounded-full mx-auto mt-3 mb-1 md:hidden" />

            {/* Header */}
            <div className="p-4 md:p-5 border-b border-amber-400/15 flex items-center justify-between bg-midnight-900/80">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-amber-500/15 border border-amber-400/30 flex items-center justify-center">
                  <Sparkles className="w-4.5 h-4.5 text-amber-400" />
                </div>
                <div>
                  <h2 className="font-cinzel text-base md:text-lg text-amber-200 font-bold tracking-wider">
                    THE WAY I SEE YOU
                  </h2>
                  <div className="flex items-center gap-1.5 text-xs text-slate-300 font-serif">
                    <span>10 songs for Jasmine</span>
                    <Heart className="w-3 h-3 text-rose-400 fill-rose-400" />
                  </div>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 min-h-[40px] min-w-[40px] rounded-full bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors flex items-center justify-center border border-slate-700/50"
                title="Close Drawer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* 10 Chapters List */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-3 md:p-4 space-y-2.5 custom-scrollbar">
              {SONGS_DATA.map((song, idx) => {
                const isCurrent = idx === currentSongIndex;
                const isCustom = !!customTracks[song.id];

                return (
                  <button
                    key={song.id}
                    onClick={() => {
                      onSelectTrack(idx);
                      onClose();
                    }}
                    className={`w-full p-3.5 rounded-2xl text-left transition-all duration-200 flex flex-col gap-1.5 group cursor-pointer ${
                      isCurrent
                        ? "bg-gradient-to-r from-amber-500/25 via-amber-500/10 to-transparent border border-amber-400/50 text-amber-100 shadow-[0_0_20px_rgba(245,158,11,0.2)]"
                        : "hover:bg-slate-800/60 bg-midnight-900/40 text-slate-300 border border-slate-800/60"
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Track Number / Equalizer */}
                        <div className="w-7 text-center text-xs font-mono shrink-0">
                          {isCurrent ? (
                            isPlaying ? (
                              <span className="flex items-end justify-center gap-0.5 h-4">
                                <span className="w-1 bg-amber-400 rounded-full animate-music-bar-1" style={{ height: "60%" }} />
                                <span className="w-1 bg-amber-300 rounded-full animate-music-bar-2" style={{ height: "100%" }} />
                                <span className="w-1 bg-amber-400 rounded-full animate-music-bar-3" style={{ height: "45%" }} />
                              </span>
                            ) : (
                              <Play className="w-3.5 h-3.5 text-amber-400 mx-auto fill-amber-400" />
                            )
                          ) : (
                            <span className="text-slate-400 group-hover:text-slate-200 font-semibold">
                              {String(song.id).padStart(2, "0")}
                            </span>
                          )}
                        </div>

                        {/* Song Title & Artist */}
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <h4
                              className={`text-sm md:text-base font-serif font-medium truncate ${
                                isCurrent ? "text-amber-200 font-semibold" : "text-slate-100 group-hover:text-amber-200"
                              }`}
                            >
                              {song.title}
                            </h4>
                            {isCustom && (
                              <span className="px-1.5 py-0.5 rounded text-[9px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                                MP3
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] text-slate-400 truncate">
                            {song.artist}
                          </p>
                        </div>
                      </div>

                      {/* Emotion Tag */}
                      <div className="text-right shrink-0 pl-2">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-sans tracking-wide border ${
                          isCurrent 
                            ? "bg-amber-400/20 border-amber-400/40 text-amber-200"
                            : "bg-slate-900/80 border-slate-700/50 text-slate-300 group-hover:text-amber-200"
                        }`}>
                          {song.shortEmotion}
                        </span>
                      </div>
                    </div>

                    {/* Dedication Quote */}
                    <p className="text-[11px] font-serif italic text-amber-100/75 pl-10 pr-2 line-clamp-2">
                      “{song.quote}”
                    </p>
                  </button>
                );
              })}

              {/* Grand Finale Jump Button */}
              <div className="pt-2">
                <button
                  onClick={() => {
                    onOpenFinale();
                    onClose();
                  }}
                  className="w-full p-3.5 rounded-2xl bg-gradient-to-r from-amber-500/20 via-rose-500/20 to-amber-500/20 border border-amber-400/45 hover:border-amber-400 text-amber-200 text-xs md:text-sm font-serif font-medium flex items-center justify-center gap-2.5 transition-all duration-300 shadow-lg hover:shadow-[0_0_25px_rgba(245,158,11,0.35)]"
                >
                  <Sunrise className="w-4 h-4 text-amber-400" />
                  <span>Jump to Grand Finale Dedicated to Jasmine 🌅</span>
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
