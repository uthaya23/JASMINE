"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  WorldState,
  GenieState,
  GeniePosition,
  MoonState,
  ConstellationPreset,
  ConstellationNode,
  WaterRipple,
  ClickMemory,
  WorldShockwave,
  WorldEventType,
  MousePosition,
  CoupleRelationshipState,
  VirtualCamera,
  FireflyTarget,
} from "@/types/world";
import { SongChapter } from "@/data/songs";
import { useAudioReactivity } from "./useAudioReactivity";
import { useDreamMode } from "./useDreamMode";
import { synthEngine } from "@/utils/synthAudio";

interface UseSceneInteractionProps {
  currentSong: SongChapter;
  currentSongIndex: number;
  isPlaying: boolean;
  isUsingSynth: boolean;
  frequencyData: Uint8Array;
  onNextTrack: () => void;
  onPrevTrack: () => void;
}

export function useSceneInteraction({
  currentSong,
  isPlaying,
  isUsingSynth,
  frequencyData,
  onNextTrack,
  onPrevTrack,
}: UseSceneInteractionProps): WorldState {
  // Audio Reactivity
  const audio = useAudioReactivity(frequencyData, isPlaying);

  // Dream Mode
  const { isDreamMode, resetDreamMode } = useDreamMode(isPlaying, currentSong.id);

  // Mouse & Touch Position with Idle detection
  const [mousePos, setMousePos] = useState<MousePosition>({
    x: 0,
    y: 0,
    normalizedX: 0,
    normalizedY: 0,
    isTouch: false,
    isIdle: false,
  });

  const idleTimerRef = useRef<number | null>(null);

  // Genie State Machine & Contextual Positioning (HIDDEN until Lamp is rubbed / song transition)
  const [genieState, setGenieStateInternal] = useState<GenieState>("HIDDEN");
  const [genieWhisper, setGenieWhisper] = useState<string | null>(null);
  const [geniePosition, setGeniePosition] = useState<GeniePosition>(currentSong.geniePosition || "lamp");
  const [genieGazeTarget, setGenieGazeTarget] = useState<{ x: number; y: number } | null>(null);

  // Moon State
  const [moonState, setMoonState] = useState<MoonState>("NORMAL");

  // Living Couple Relationship State
  const getInitialCoupleState = (songId: number, actId: number): CoupleRelationshipState => {
    if (actId === 1) return songId <= 2 ? "DISTANT" : "NOTICE";
    if (actId === 2) return songId <= 7 ? "CONNECTION" : "TOGETHER";
    if (actId === 3) return "TOGETHER";
    if (actId === 4) return "DISTANT"; // distance & longing
    return "EMOTIONAL"; // Act 5 Hope & Sunrise
  };

  const [coupleState, setCoupleState] = useState<CoupleRelationshipState>(
    getInitialCoupleState(currentSong.id, currentSong.actId)
  );

  // Virtual Camera
  const [camera, setCamera] = useState<VirtualCamera>({
    x: 0,
    y: 0,
    zoom: 1.0,
    rotation: 0,
  });

  // Targeted Firefly AI
  const [fireflyTarget, setFireflyTarget] = useState<FireflyTarget | null>(null);

  // Constellations
  const [constellationNodes, setConstellationNodes] = useState<ConstellationNode[]>([]);
  const [activeConstellationPreset, setActiveConstellationPreset] = useState<ConstellationPreset>("NONE");
  const [starClickCount, setStarClickCount] = useState<number>(0);
  const [isHeartRain, setIsHeartRain] = useState<boolean>(false);

  // Lamp Rub
  const [lampRubProgress, setLampRubProgress] = useState<number>(0);

  // Shockwaves, Water Ripples & Firefly Click Memory
  const [activeShockwaves, setActiveShockwaves] = useState<WorldShockwave[]>([]);
  const [waterRipples, setWaterRipples] = useState<WaterRipple[]>([]);
  const [clickMemories, setClickMemories] = useState<ClickMemory[]>([]);

  // Transition state
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  // Capabilities
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(false);

  // Detect Mobile & Reduced Motion
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || "ontouchstart" in window);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setIsReducedMotion(mediaQuery.matches);
    const handleMotionChange = (e: MediaQueryListEvent) => setIsReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handleMotionChange);

    return () => {
      window.removeEventListener("resize", checkMobile);
      mediaQuery.removeEventListener("change", handleMotionChange);
    };
  }, []);

  // Mouse Movement & 10s Inactivity Breathing Detection
  useEffect(() => {
    const resetIdleTimer = () => {
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
      setMousePos((prev) => (prev.isIdle ? { ...prev, isIdle: false } : prev));

      idleTimerRef.current = window.setTimeout(() => {
        setMousePos((prev) => ({ ...prev, isIdle: true }));
      }, 10000);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const normalizedX = (e.clientX / innerWidth - 0.5) * 2;
      const normalizedY = (e.clientY / innerHeight - 0.5) * 2;

      setMousePos({
        x: e.clientX,
        y: e.clientY,
        normalizedX,
        normalizedY,
        isTouch: false,
        isIdle: false,
      });
      resetIdleTimer();
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    resetIdleTimer();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current);
    };
  }, []);

  // Virtual Camera Smooth State (Driven smoothly by mousePos, audio bass and song without 60fps RAF state churn)
  useEffect(() => {
    const breathingZoom = 1.0 + audio.smoothedBass * 0.02;
    const isClimaxSong = currentSong.id === 5 || currentSong.id === 8 || currentSong.id === 10;
    const targetZoom = isClimaxSong ? breathingZoom + 0.035 : breathingZoom;

    setCamera({
      x: isReducedMotion ? 0 : mousePos.normalizedX * -8,
      y: isReducedMotion ? 0 : mousePos.normalizedY * -5,
      zoom: isReducedMotion ? 1.0 : targetZoom,
      rotation: isReducedMotion ? 0 : mousePos.normalizedX * 0.4,
    });
  }, [audio.smoothedBass, mousePos.normalizedX, mousePos.normalizedY, isReducedMotion, currentSong.id]);

  // Song Change: Update Couple State, Constellations & Reset Transition
  useEffect(() => {
    setIsTransitioning(true);
    setCoupleState(getInitialCoupleState(currentSong.id, currentSong.actId));
    setMoonState("NORMAL");
    setActiveConstellationPreset("NONE");
    setConstellationNodes([]);
    setFireflyTarget(null);
    resetDreamMode();

    const transitionTimer = setTimeout(() => {
      setIsTransitioning(false);
    }, 1200);

    return () => clearTimeout(transitionTimer);
  }, [currentSong.id, currentSong.actId]);

  // Pause / Resume Audio Sparkle
  const prevPlayingRef = useRef<boolean>(isPlaying);
  useEffect(() => {
    if (prevPlayingRef.current !== isPlaying) {
      if (isPlaying) {
        synthEngine.playSparkle();
      }
      prevPlayingRef.current = isPlaying;
    }
  }, [isPlaying]);

  // Shockwave & Water Ripple Animation Tick
  useEffect(() => {
    if (activeShockwaves.length === 0 && waterRipples.length === 0) return;

    const interval = setInterval(() => {
      setActiveShockwaves((prev) =>
        prev
          .map((s) => ({
            ...s,
            radius: s.radius + 8,
            alpha: s.alpha - 0.04,
          }))
          .filter((s) => s.alpha > 0)
      );

      setWaterRipples((prev) =>
        prev
          .map((r) => ({
            ...r,
            radius: r.radius + 2.5,
            alpha: r.alpha - 0.03,
          }))
          .filter((r) => r.alpha > 0)
      );
    }, 30);

    return () => clearInterval(interval);
  }, [activeShockwaves.length, waterRipples.length]);

  // UNIFIED WORLD REACTION CHAIN (Section 9 & 16)
  const triggerWorldEvent = useCallback(
    (eventType: WorldEventType, x?: number, y?: number) => {
      const clickX = x ?? window.innerWidth * 0.5;
      const clickY = y ?? window.innerHeight * 0.5;

      // 1. Record Click Memory for Fireflies
      setClickMemories((prev) => [...prev.slice(-10), { x: clickX, y: clickY, timestamp: Date.now() }]);

      if (eventType === "GENIE_CLICK") {
        synthEngine.playSparkle();
        setGenieStateInternal("MAGIC");

        setActiveShockwaves((prev) => [
          ...prev,
          {
            id: Date.now(),
            x: clickX,
            y: clickY,
            radius: 10,
            maxRadius: 350,
            alpha: 0.8,
            color: "#38BDF8",
          },
        ]);

        setMoonState("SMILING");
        setTimeout(() => setMoonState("NORMAL"), 3000);

        setTimeout(() => {
          setGenieStateInternal(currentSong.genieMood || "IDLE");
        }, 3200);
      } else if (eventType === "MOON_CLICK") {
        synthEngine.playMoonChime();

        setGenieGazeTarget({ x: window.innerWidth * 0.8, y: window.innerHeight * 0.15 });
        setGenieStateInternal("OBSERVING");

        setActiveShockwaves((prev) => [
          ...prev,
          {
            id: Date.now(),
            x: clickX,
            y: clickY,
            radius: 15,
            maxRadius: 400,
            alpha: 0.9,
            color: "#FEF08A",
          },
        ]);

        // Fireflies flock toward moon
        setFireflyTarget({
          x: window.innerWidth * 0.82,
          y: window.innerHeight * 0.18,
          name: "moon",
          timestamp: Date.now(),
        });
        setTimeout(() => setFireflyTarget(null), 5000);

        setTimeout(() => {
          setGenieGazeTarget(null);
          setGenieStateInternal(currentSong.genieMood || "IDLE");
        }, 4000);
      } else if (eventType === "LANTERN_CLICK") {
        synthEngine.playSparkle();

        // Genie notices lantern
        setGenieGazeTarget({ x: clickX, y: clickY });
        setGenieStateInternal("CURIOUS");

        setActiveShockwaves((prev) => [
          ...prev,
          {
            id: Date.now(),
            x: clickX,
            y: clickY,
            radius: 8,
            maxRadius: 200,
            alpha: 0.75,
            color: "#F59E0B",
          },
        ]);

        // Targeted Fireflies stream from lantern directly to Jasmine!
        setFireflyTarget({
          x: window.innerWidth * 0.52,
          y: window.innerHeight * 0.8,
          name: "jasmine",
          timestamp: Date.now(),
        });
        setTimeout(() => setFireflyTarget(null), 5500);

        setTimeout(() => {
          setGenieGazeTarget(null);
          setGenieStateInternal(currentSong.genieMood || "IDLE");
        }, 3000);
      } else if (eventType === "JASMINE_CLICK" || eventType === "TRAVELER_CLICK") {
        synthEngine.playSparkle();
        setCoupleState("EMOTIONAL");

        setActiveShockwaves((prev) => [
          ...prev,
          {
            id: Date.now(),
            x: clickX,
            y: clickY,
            radius: 12,
            maxRadius: 250,
            alpha: 0.85,
            color: "#FDA4AF",
          },
        ]);

        setFireflyTarget({
          x: window.innerWidth * 0.5,
          y: window.innerHeight * 0.78,
          name: "jasmine",
          timestamp: Date.now(),
        });
        setTimeout(() => setFireflyTarget(null), 6000);
      } else if (eventType === "WATER_CLICK") {
        synthEngine.playSparkle();
        setWaterRipples((prev) => [
          ...prev,
          {
            id: Date.now() + Math.random(),
            x: clickX,
            y: clickY,
            radius: 5,
            maxRadius: 80,
            alpha: 0.9,
          },
        ]);
      } else if (eventType === "STAR_CLICK") {
        synthEngine.playSparkle();
      }
    },
    [currentSong.genieMood]
  );

  // Actions
  const setGenieState = useCallback((state: GenieState, whisper: string | null = null) => {
    setGenieStateInternal(state);
    if (whisper) setGenieWhisper(whisper);
  }, []);

  const setMoonStateAction = useCallback((state: MoonState) => {
    setMoonState(state);
  }, []);

  const setCoupleStateAction = useCallback((state: CoupleRelationshipState) => {
    setCoupleState(state);
  }, []);

  const setFireflyTargetAction = useCallback((target: FireflyTarget | null) => {
    setFireflyTarget(target);
  }, []);

  const triggerSparkle = useCallback((x: number, y: number, color?: string) => {
    synthEngine.playSparkle();
  }, []);

  const triggerGenieMagic = useCallback(() => {
    triggerWorldEvent("GENIE_CLICK");
  }, [triggerWorldEvent]);

  const triggerPortal = useCallback(() => {
    synthEngine.playMoonChime();
    setGenieStateInternal("PORTAL");
    setTimeout(() => {
      setGenieStateInternal("HAPPY");
      setTimeout(() => setGenieStateInternal(currentSong.genieMood || "IDLE"), 2500);
    }, 4200);
  }, [currentSong.genieMood]);

  const addConstellationNode = useCallback((node: ConstellationNode) => {
    synthEngine.playSparkle();
    setConstellationNodes((prev) => [...prev, node]);

    setStarClickCount((prevCount) => {
      const next = prevCount + 1;
      if (next >= 20) {
        synthEngine.playMoonChime();
        setIsHeartRain(true);
        setGenieStateInternal("CELEBRATING");
        setGenieWhisper("You've unlocked the Starlight Heart Rain! 💖");
        setTimeout(() => {
          setIsHeartRain(false);
          setGenieWhisper(null);
          setGenieStateInternal(currentSong.genieMood || "IDLE");
        }, 10000);
        return 0;
      }
      return next;
    });
  }, [currentSong.genieMood]);

  const clearConstellation = useCallback(() => {
    setConstellationNodes([]);
    setActiveConstellationPreset("NONE");
  }, []);

  const applyConstellationPreset = useCallback((preset: ConstellationPreset) => {
    synthEngine.playMoonChime();
    setActiveConstellationPreset(preset);
    if (preset === "HEART") setMoonState("HEART_CONSTELLATION");
  }, []);

  const triggerHeartRain = useCallback(() => {
    synthEngine.playMoonChime();
    setIsHeartRain(true);
    setTimeout(() => setIsHeartRain(false), 8000);
  }, []);

  const summonGenieFromLamp = useCallback(() => {
    synthEngine.playMoonChime();
    setGeniePosition("lamp");
    setGenieStateInternal("LAUGHING");
    setGenieWhisper("Your wish is my command, Princess Jasmine ✨");
    setTimeout(() => {
      setGenieStateInternal("HAPPY");
      setTimeout(() => {
        setGenieWhisper(null);
        setGenieStateInternal("HIDDEN");
      }, 5000);
    }, 2500);
  }, []);

  const rubLamp = useCallback(
    (amount: number) => {
      setLampRubProgress((prev) => {
        const next = Math.min(100, prev + amount);
        if (next >= 100 && prev < 100) {
          summonGenieFromLamp();
          return 0;
        }
        return next;
      });
    },
    [summonGenieFromLamp]
  );

  const addWaterRipple = useCallback((x: number, y: number) => {
    triggerWorldEvent("WATER_CLICK", x, y);
  }, [triggerWorldEvent]);

  const recordClickMemory = useCallback((x: number, y: number) => {
    setClickMemories((prev) => [...prev.slice(-12), { x, y, timestamp: Date.now() }]);
  }, []);

  return {
    actId: currentSong.actId,
    actRoman: currentSong.actRoman,
    actTitle: currentSong.actTitle,
    chapterNumber: currentSong.id,
    currentSong,
    isPlaying,
    isUsingSynth,
    audio,
    mousePos,
    weather: currentSong.weather,
    genieState,
    geniePosition,
    genieWhisper,
    genieGazeTarget,
    moonState,
    coupleState,
    camera,
    fireflyTarget,
    isDreamMode,
    isTransitioning,
    constellationNodes,
    activeConstellationPreset,
    isHeartRain,
    starClickCount,
    lampRubProgress,
    waterRipples,
    clickMemories,
    activeShockwaves,
    isMobile,
    isReducedMotion,

    triggerWorldEvent,
    setGenieState,
    setMoonState: setMoonStateAction,
    setCoupleState: setCoupleStateAction,
    setFireflyTarget: setFireflyTargetAction,
    triggerSparkle,
    triggerGenieMagic,
    triggerPortal,
    addConstellationNode,
    clearConstellation,
    applyConstellationPreset,
    triggerHeartRain,
    summonGenieFromLamp,
    rubLamp,
    addWaterRipple,
    recordClickMemory,
  };
}
