"use client";

import React, { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Upload, Music, CheckCircle2, Sparkles } from "lucide-react";
import { SONGS_DATA } from "@/data/songs";
import { CustomTrackMap } from "@/hooks/useAudioPlayer";

interface AudioDropzoneModalProps {
  isOpen: boolean;
  onClose: () => void;
  customTracks: CustomTrackMap;
  onUploadTrack: (trackId: number, file: File) => void;
}

export const AudioDropzoneModal: React.FC<AudioDropzoneModalProps> = ({
  isOpen,
  onClose,
  customTracks,
  onUploadTrack,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const selectedTrackIdRef = useRef<number>(1);

  const handleTriggerUpload = (trackId: number) => {
    selectedTrackIdRef.current = trackId;
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onUploadTrack(selectedTrackIdRef.current, file);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 select-none">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="relative z-10 w-full max-w-2xl bg-midnight-950/95 border border-amber-400/30 rounded-2xl p-6 shadow-2xl backdrop-blur-2xl text-white space-y-5"
          >
            {/* Hidden native file input */}
            <input
              type="file"
              ref={fileInputRef}
              accept="audio/*"
              className="hidden"
              onChange={handleFileChange}
            />

            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <Music className="w-5 h-5 text-amber-400" />
                <div>
                  <h3 className="font-cinzel text-lg font-bold text-amber-200">Audio Tracks Manager</h3>
                  <p className="text-xs text-slate-400">
                    Place MP3 files in <code className="text-amber-300">/public/audio/</code> or load them below
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Status explanation */}
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-400/20 text-xs text-amber-200/90 leading-relaxed flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong>Automatic Dual-Engine:</strong> If no local MP3 file is placed in <code className="text-amber-300">/public/audio/</code>, the website smoothly plays <strong>ambient romantic synthesizer melodies</strong> with responsive waveforms. You can drop any local MP3 file on a track below anytime!
              </div>
            </div>

            {/* Track rows */}
            <div className="space-y-2 max-h-[50vh] overflow-y-auto custom-scrollbar pr-1">
              {SONGS_DATA.map((song) => {
                const isCustomLoaded = !!customTracks[song.id];

                return (
                  <div
                    key={song.id}
                    className="flex items-center justify-between p-2.5 rounded-xl bg-midnight-900/50 border border-slate-800/80 hover:border-amber-400/30 transition-all text-xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-6 text-center font-mono text-slate-500">
                        {String(song.id).padStart(2, "0")}
                      </span>
                      <div className="min-w-0">
                        <div className="font-serif font-medium text-slate-200 truncate">
                          {song.title}
                        </div>
                        <div className="text-[11px] text-slate-400 truncate">
                          {song.artist}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {isCustomLoaded ? (
                        <div className="flex items-center gap-1 text-emerald-400 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span className="truncate max-w-[100px]">{customTracks[song.id].fileName}</span>
                        </div>
                      ) : (
                        <span className="text-[10px] text-slate-500">
                          Synth Ready
                        </span>
                      )}

                      <button
                        onClick={() => handleTriggerUpload(song.id)}
                        className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-amber-500/20 text-slate-300 hover:text-amber-200 border border-slate-700 hover:border-amber-400/40 transition-colors flex items-center gap-1 text-[11px]"
                      >
                        <Upload className="w-3 h-3" />
                        <span>Load File</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
