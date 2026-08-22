"use client";

import { useState, useEffect, useRef } from "react";

export function useDreamMode(isPlaying: boolean, songId: number) {
  const [isDreamMode, setIsDreamMode] = useState<boolean>(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    // Reset dream mode on song change
    setIsDreamMode(false);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (isPlaying) {
      // After 45 seconds of sustained playback, gently enter Dream Mode
      timerRef.current = window.setTimeout(() => {
        setIsDreamMode(true);
      }, 45000);
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isPlaying, songId]);

  const resetDreamMode = () => {
    setIsDreamMode(false);
  };

  return { isDreamMode, resetDreamMode };
}
