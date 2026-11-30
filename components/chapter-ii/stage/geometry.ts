"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * Paths in Chapter II are authored in small abstract units (e.g. 0–100) and
 * drawn in real pixels. Drawing in pixels keeps strokes even and lets
 * pathLength animations stay accurate (non-scaling strokes break them).
 */
export function scalePath(d: string, sx: number, sy: number): string {
  return d.replace(/(-?\d*\.?\d+),(-?\d*\.?\d+)/g, (_, x: string, y: string) => `${(Number(x) * sx).toFixed(2)},${(Number(y) * sy).toFixed(2)}`);
}

export function useElementSize<T extends HTMLElement>(ref: RefObject<T>) {
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setSize({ w: el.clientWidth, h: el.clientHeight });
    update();
    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", update);
      return () => window.removeEventListener("resize", update);
    }
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [ref]);
  return size;
}
