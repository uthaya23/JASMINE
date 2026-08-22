"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Keyboard, Sparkles } from "lucide-react";

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SHORTCUTS = [
  { key: "Space", desc: "Play / Pause Music" },
  { key: "→", desc: "Next Song Chapter" },
  { key: "←", desc: "Previous Song Chapter" },
  { key: "↑ / ↓", desc: "Adjust Volume Up / Down" },
  { key: "M", desc: "Toggle Mute" },
  { key: "F", desc: "Toggle Fullscreen Mode" },
  { key: "P", desc: "Open / Close Chapters Playlist" },
  { key: "L", desc: "Toggle Story Quote & Lyrics" },
  { key: "Double-Click Moon", desc: "Form Heart Constellation ✨" },
  { key: "Click Stars", desc: "Create Starlight Burst" },
];

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  onClose,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 select-none">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative z-10 w-full max-w-md bg-midnight-950/95 border border-amber-400/30 rounded-2xl p-6 shadow-2xl backdrop-blur-2xl text-white space-y-5"
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <Keyboard className="w-5 h-5 text-amber-400" />
                <h3 className="font-cinzel text-lg font-bold text-amber-200">Interactive Shortcuts</h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-2.5 max-h-[60vh] overflow-y-auto custom-scrollbar pr-1">
              {SHORTCUTS.map((s, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between py-1.5 px-3 rounded-lg bg-midnight-900/50 border border-slate-800/60 text-xs"
                >
                  <span className="text-slate-300 font-sans">{s.desc}</span>
                  <kbd className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-amber-300 font-mono font-medium shadow-sm">
                    {s.key}
                  </kbd>
                </div>
              ))}
            </div>

            <div className="pt-2 text-center text-xs text-slate-500 italic font-serif">
              Designed with love for Jasmine ✨
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
