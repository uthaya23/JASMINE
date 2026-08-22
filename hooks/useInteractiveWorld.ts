"use client";

import { useState, useEffect, useCallback } from "react";
import { synthEngine } from "@/utils/synthAudio";

export interface SparklePoint {
  id: number;
  x: number;
  y: number;
  color: string;
  size: number;
}

export function useInteractiveWorld(onSwipeLeft?: () => void, onSwipeRight?: () => void) {
  const [mousePos, setMousePos] = useState<{ x: number; y: number; normalizedX: number; normalizedY: number }>({
    x: 0,
    y: 0,
    normalizedX: 0,
    normalizedY: 0,
  });
  const [sparkles, setSparkles] = useState<SparklePoint[]>([]);
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);

  // Mouse Move Parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const normalizedX = (e.clientX / innerWidth - 0.5) * 2; // -1 to 1
      const normalizedY = (e.clientY / innerHeight - 0.5) * 2; // -1 to 1
      setMousePos({
        x: e.clientX,
        y: e.clientY,
        normalizedX,
        normalizedY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Touch swipe detection for mobile track changing
  useEffect(() => {
    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        setTouchStart({ x: e.touches[0].clientX, y: e.touches[0].clientY });
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (!touchStart) return;
      const touchEnd = { x: e.changedTouches[0].clientX, y: e.changedTouches[0].clientY };
      const diffX = touchEnd.x - touchStart.x;
      const diffY = touchEnd.y - touchStart.y;

      // Minimum swipe distance of 50px, mostly horizontal
      if (Math.abs(diffX) > 50 && Math.abs(diffX) > Math.abs(diffY) * 1.5) {
        if (diffX < 0 && onSwipeLeft) {
          onSwipeLeft(); // Swipe Left -> Next Track
        } else if (diffX > 0 && onSwipeRight) {
          onSwipeRight(); // Swipe Right -> Prev Track
        }
      }
      setTouchStart(null);
    };

    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [touchStart, onSwipeLeft, onSwipeRight]);

  // Click Sparkle Creator
  const triggerSparkleAt = useCallback((x: number, y: number, color = "#FDE68A") => {
    synthEngine.playSparkle();
    const newSparkles: SparklePoint[] = Array.from({ length: 8 }, (_, i) => ({
      id: Date.now() + i + Math.random(),
      x: x + (Math.random() - 0.5) * 40,
      y: y + (Math.random() - 0.5) * 40,
      color,
      size: Math.random() * 4 + 2,
    }));

    setSparkles((prev) => [...prev.slice(-30), ...newSparkles]);
    setTimeout(() => {
      setSparkles((prev) => prev.filter((s) => !newSparkles.find((ns) => ns.id === s.id)));
    }, 1000);
  }, []);

  return {
    mousePos,
    sparkles,
    triggerSparkleAt,
  };
}
