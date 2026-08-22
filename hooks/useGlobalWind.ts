"use client";

import { useState, useEffect } from "react";

export interface WindState {
  speed: number; // 0 to 1
  gust: number; // transient gust factor
  direction: number; // radians (usually drifting rightward ~0.2)
  phase: number;
}

export function useGlobalWind(weather: string = "CLEAR_NIGHT"): WindState {
  const [wind, setWind] = useState<WindState>({
    speed: 0.4,
    gust: 0,
    direction: 0.15,
    phase: 0,
  });

  useEffect(() => {
    let animationFrameId: number;
    let startTime = performance.now();

    const baseSpeed = weather === "BREEZE" ? 0.7 : weather === "RAIN" ? 0.85 : 0.4;

    const updateWind = (time: number) => {
      const elapsed = (time - startTime) * 0.001;

      // Complex wind using multiple harmonic sine waves
      const gust1 = Math.sin(elapsed * 0.8) * 0.25;
      const gust2 = Math.sin(elapsed * 1.9 + 1.2) * 0.15;
      const microTurbulence = Math.sin(elapsed * 4.2) * 0.08;

      const currentGust = Math.max(0, gust1 + gust2 + microTurbulence);
      const currentSpeed = baseSpeed + currentGust * 0.5;

      setWind({
        speed: currentSpeed,
        gust: currentGust,
        direction: 0.15 + Math.sin(elapsed * 0.3) * 0.05,
        phase: elapsed,
      });

      animationFrameId = requestAnimationFrame(updateWind);
    };

    animationFrameId = requestAnimationFrame(updateWind);
    return () => cancelAnimationFrame(animationFrameId);
  }, [weather]);

  return wind;
}
