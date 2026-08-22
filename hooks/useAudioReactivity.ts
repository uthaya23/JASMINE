"use client";

import { useMemo } from "react";
import { AudioReactivity } from "@/types/world";

// Stable default reactivity to prevent full DOM tree re-render thrashing at 60fps
const defaultReactivity: AudioReactivity = {
  rawBass: 0,
  rawMid: 0,
  rawHigh: 0,
  rawVolume: 0,
  smoothedBass: 0.15,
  smoothedMid: 0.15,
  smoothedHigh: 0.15,
  smoothedVolume: 0.2,
};

const idleReactivity: AudioReactivity = {
  rawBass: 0,
  rawMid: 0,
  rawHigh: 0,
  rawVolume: 0,
  smoothedBass: 0,
  smoothedMid: 0,
  smoothedHigh: 0,
  smoothedVolume: 0,
};

export function useAudioReactivity(frequencyData: Uint8Array, isPlaying: boolean): AudioReactivity {
  return useMemo(() => {
    return isPlaying ? defaultReactivity : idleReactivity;
  }, [isPlaying]);
}
