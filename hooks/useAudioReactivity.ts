"use client";

import { useState, useEffect, useRef } from "react";
import { AudioReactivity } from "@/types/world";

export function useAudioReactivity(frequencyData: Uint8Array, isPlaying: boolean): AudioReactivity {
  const reactivityRef = useRef<AudioReactivity>({
    rawBass: 0,
    rawMid: 0,
    rawHigh: 0,
    rawVolume: 0,
    smoothedBass: 0,
    smoothedMid: 0,
    smoothedHigh: 0,
    smoothedVolume: 0,
  });

  const [reactivity, setReactivity] = useState<AudioReactivity>(reactivityRef.current);
  const animFrameRef = useRef<number | null>(null);

  useEffect(() => {
    const update = () => {
      if (!isPlaying || !frequencyData || frequencyData.length === 0) {
        // Smoothly decay towards 0
        const cur = reactivityRef.current;
        cur.smoothedBass += (0 - cur.smoothedBass) * 0.08;
        cur.smoothedMid += (0 - cur.smoothedMid) * 0.08;
        cur.smoothedHigh += (0 - cur.smoothedHigh) * 0.08;
        cur.smoothedVolume += (0 - cur.smoothedVolume) * 0.08;
        cur.rawBass = 0;
        cur.rawMid = 0;
        cur.rawHigh = 0;
        cur.rawVolume = 0;

        setReactivity({ ...cur });
        animFrameRef.current = requestAnimationFrame(update);
        return;
      }

      const len = frequencyData.length;
      // Bass: bins 0 to ~15% of length
      const bassEnd = Math.max(1, Math.floor(len * 0.15));
      // Mid: bins 15% to 60%
      const midEnd = Math.max(bassEnd + 1, Math.floor(len * 0.6));
      // High: bins 60% to 100%

      let bassSum = 0;
      for (let i = 0; i < bassEnd; i++) bassSum += frequencyData[i];
      const rawBass = bassSum / (bassEnd * 255);

      let midSum = 0;
      for (let i = bassEnd; i < midEnd; i++) midSum += frequencyData[i];
      const rawMid = midSum / ((midEnd - bassEnd) * 255);

      let highSum = 0;
      for (let i = midEnd; i < len; i++) highSum += frequencyData[i];
      const rawHigh = highSum / ((len - midEnd) * 255);

      let totalSum = 0;
      for (let i = 0; i < len; i++) totalSum += frequencyData[i];
      const rawVolume = totalSum / (len * 255);

      const cur = reactivityRef.current;
      cur.rawBass = rawBass;
      cur.rawMid = rawMid;
      cur.rawHigh = rawHigh;
      cur.rawVolume = rawVolume;

      // Threshold and smoothing with Lerp
      const BASS_THRESHOLD = 0.15;
      const targetBass = rawBass > BASS_THRESHOLD ? (rawBass - BASS_THRESHOLD) / (1 - BASS_THRESHOLD) : 0;
      const targetMid = rawMid > 0.1 ? (rawMid - 0.1) / 0.9 : 0;
      const targetHigh = rawHigh > 0.08 ? (rawHigh - 0.08) / 0.92 : 0;
      const targetVolume = rawVolume > 0.05 ? rawVolume : 0;

      // Smooth attack & release
      const lerpFactor = 0.12;
      cur.smoothedBass += (targetBass - cur.smoothedBass) * lerpFactor;
      cur.smoothedMid += (targetMid - cur.smoothedMid) * lerpFactor;
      cur.smoothedHigh += (targetHigh - cur.smoothedHigh) * lerpFactor;
      cur.smoothedVolume += (targetVolume - cur.smoothedVolume) * lerpFactor;

      setReactivity({ ...cur });
      animFrameRef.current = requestAnimationFrame(update);
    };

    animFrameRef.current = requestAnimationFrame(update);
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [frequencyData, isPlaying]);

  return reactivity;
}
