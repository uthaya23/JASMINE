export type ActId = 1 | 2 | 3 | 4 | 5;

export type GenieState =
  | "IDLE"
  | "OBSERVING"
  | "CURIOUS"
  | "MAGIC"
  | "PORTAL"
  | "TRANSITIONING"
  | "PAUSED"
  | "CELEBRATING"
  | "QUIET"
  | "HAPPY"
  | "SPIN"
  | "RESTING"
  | "LAUGHING"
  | "BOWING"
  | "EASTER_EGG"
  | "HIDDEN";

export type GeniePosition = "lamp" | "palace-balcony" | "sky" | "characters" | "carpet" | "foreground";

export type WeatherType =
  | "CLEAR_NIGHT"
  | "BREEZE"
  | "FIRELIGHT"
  | "RAIN"
  | "MIST"
  | "STAR_RAIN"
  | "GOLDEN_DUST"
  | "SUNRISE"
  | "SANDSTORM"
  | "AURORA";

export type MoonState = "NORMAL" | "SMILING" | "HEART_CONSTELLATION" | "CLOUDS_COVERED" | "SECRET_QUOTE";

export type ConstellationPreset = "NONE" | "HEART" | "INFINITY" | "J" | "U";

export type CoupleRelationshipState = "DISTANT" | "NOTICE" | "CONNECTION" | "TOGETHER" | "EMOTIONAL";

export type CinematicShotType =
  | "EXTREME_WIDE"
  | "WIDE"
  | "MEDIUM"
  | "CLOSE_UP"
  | "TWO_SHOT"
  | "OVER_THE_SHOULDER"
  | "SILHOUETTE_SHOT"
  | "AERIAL_SHOT"
  | "PORTRAIT_WIDE"
  | "PORTRAIT_MEDIUM"
  | "PORTRAIT_CLOSE";

export interface SceneMoment {
  time: number; // in seconds
  state: "intro" | "notice" | "warmth" | "connection" | "peak" | "transition" | "settle";
  shot: CinematicShotType;
  cameraZoom?: number;
  cameraX?: number;
  cameraY?: number;
}

export interface VirtualCamera {
  x: number;
  y: number;
  zoom: number;
  rotation: number;
}

export interface ConstellationNode {
  id: number;
  x: number;
  y: number;
}

export interface WaterRipple {
  id: number;
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export interface ClickMemory {
  x: number;
  y: number;
  timestamp: number;
}

export interface WorldShockwave {
  id: number;
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

export interface FireflyTarget {
  x: number;
  y: number;
  name: "jasmine" | "traveler" | "moon" | "genie" | "lamp" | "cursor";
  timestamp: number;
}

export interface AudioReactivity {
  rawBass: number;
  rawMid: number;
  rawHigh: number;
  rawVolume: number;
  smoothedBass: number;
  smoothedMid: number;
  smoothedHigh: number;
  smoothedVolume: number;
  isBeat?: boolean;
}

export interface MousePosition {
  x: number;
  y: number;
  normalizedX: number; // -1 to 1
  normalizedY: number; // -1 to 1
  isTouch: boolean;
  isIdle: boolean;
}

export type WorldEventType =
  | "GENIE_CLICK"
  | "MOON_CLICK"
  | "LANTERN_CLICK"
  | "WATER_CLICK"
  | "STAR_CLICK"
  | "JASMINE_CLICK"
  | "TRAVELER_CLICK";

export interface WorldState {
  actId: ActId;
  actRoman: string;
  actTitle: string;
  chapterNumber: number;
  currentSong: any;
  isPlaying: boolean;
  isUsingSynth: boolean;
  audio: AudioReactivity;
  mousePos: MousePosition;
  weather: WeatherType;
  genieState: GenieState;
  geniePosition: GeniePosition;
  genieWhisper: string | null;
  genieGazeTarget: { x: number; y: number } | null;
  moonState: MoonState;
  coupleState: CoupleRelationshipState;
  camera: VirtualCamera;
  fireflyTarget: FireflyTarget | null;
  isDreamMode: boolean;
  isTransitioning: boolean;
  constellationNodes: ConstellationNode[];
  activeConstellationPreset: ConstellationPreset;
  isHeartRain: boolean;
  starClickCount: number;
  lampRubProgress: number;
  waterRipples: WaterRipple[];
  clickMemories: ClickMemory[];
  activeShockwaves: WorldShockwave[];
  isMobile: boolean;
  isReducedMotion: boolean;

  // Cinematic Shot State
  currentShot?: CinematicShotType;

  // Unified Reaction Chain Action
  triggerWorldEvent: (eventType: WorldEventType, x?: number, y?: number) => void;

  // Actions
  setGenieState: (state: GenieState, whisper?: string | null) => void;
  setMoonState: (state: MoonState) => void;
  setCoupleState: (state: CoupleRelationshipState) => void;
  setFireflyTarget: (target: FireflyTarget | null) => void;
  triggerSparkle: (x: number, y: number, color?: string) => void;
  triggerGenieMagic: () => void;
  triggerPortal: () => void;
  addConstellationNode: (node: ConstellationNode) => void;
  clearConstellation: () => void;
  applyConstellationPreset: (preset: ConstellationPreset) => void;
  triggerHeartRain: () => void;
  summonGenieFromLamp: () => void;
  rubLamp: (amount: number) => void;
  addWaterRipple: (x: number, y: number) => void;
  recordClickMemory: (x: number, y: number) => void;
}
