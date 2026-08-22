"use client";

import { useMemo } from "react";

export interface WindState {
  speed: number;
  gust: number;
  direction: number;
  phase: number;
}

const defaultWind: WindState = {
  speed: 0.4,
  gust: 0.1,
  direction: 0.15,
  phase: 0,
};

export function useGlobalWind(weather: string = "CLEAR_NIGHT"): WindState {
  return useMemo(() => {
    const baseSpeed = weather === "BREEZE" ? 0.6 : weather === "RAIN" ? 0.8 : 0.4;
    return {
      speed: baseSpeed,
      gust: 0.15,
      direction: 0.15,
      phase: 0,
    };
  }, [weather]);
}
