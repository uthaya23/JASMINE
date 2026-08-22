import { WeatherType, ActId, GeniePosition, CinematicShotType, SceneMoment } from "@/types/world";

export interface SongChapter {
  id: number;
  actId: ActId;
  actTitle: string;
  actRoman: string;
  title: string;
  artist: string;
  movie?: string;
  year?: string;
  emotion: string;
  shortEmotion: string;
  quote: string;
  genieNarration: string;
  sceneDescription: string;
  weather: WeatherType;
  environmentType:
    | "midnight"
    | "market"
    | "breeze"
    | "constellation"
    | "carpet-night"
    | "celestial"
    | "sunrise-walk"
    | "river-distance"
    | "rain"
    | "blooming"
    | "horizon"
    | "lantern-warm"
    | "carpet-dawn"
    | "grand-finale";
  actParticles: "feathers" | "petals" | "sacred_cosmic" | "rain_ripples" | "doves_sunrise";
  genieMood: "OBSERVING" | "HAPPY" | "MAGIC" | "IDLE" | "QUIET";
  geniePosition: GeniePosition;
  fireflyIntensity: number; // 0 to 1
  lanternIntensity: number; // 0 to 1
  moonIntensity: number; // 0 to 1
  carpetVisibility: number; // 0 to 1
  colorGrade: {
    name: string;
    ambient: string;
    rimLight: string;
  };
  themeColor: {
    primary: string;
    accent: string;
    glow: string;
    skyTop: string;
    skyBottom: string;
  };
  sceneTimeline: SceneMoment[];
  audioSrc: string;
  tempo?: number;
}

export const SONGS_DATA: SongChapter[] = [
  // =========================================================================
  // 01 — PEHLI DAFA (Atif Aslam) — First notice
  // =========================================================================
  {
    id: 1,
    actId: 1,
    actTitle: "The First Glance",
    actRoman: "01",
    title: "Pehli Dafa",
    artist: "Atif Aslam",
    year: "2017",
    emotion: "First Notice",
    shortEmotion: "First notice",
    quote: "Maybe it was just a moment. But something about you made me notice.",
    genieNarration: "A quiet midnight beneath the silver Agrabah moon ✨",
    sceneDescription: "Moonlit palace terrace under a deep blue sky as Aladdin notices Princess Jasmine across the quiet moonlight.",
    weather: "CLEAR_NIGHT",
    environmentType: "midnight",
    actParticles: "feathers",
    genieMood: "OBSERVING",
    geniePosition: "lamp",
    fireflyIntensity: 0.35,
    lanternIntensity: 0.45,
    moonIntensity: 0.85,
    carpetVisibility: 0.0,
    colorGrade: {
      name: "Deep Blue & Silver Moonlight",
      ambient: "rgba(3, 7, 18, 0.75)",
      rimLight: "rgba(224, 242, 254, 0.4)",
    },
    themeColor: {
      primary: "#38BDF8",
      accent: "#FDE68A",
      glow: "rgba(56, 189, 248, 0.35)",
      skyTop: "#020617",
      skyBottom: "#0C192E",
    },
    sceneTimeline: [
      { time: 0, state: "intro", shot: "EXTREME_WIDE", cameraZoom: 1.0, cameraX: 0, cameraY: 0 },
      { time: 18, state: "notice", shot: "OVER_THE_SHOULDER", cameraZoom: 1.05, cameraX: 10, cameraY: 0 },
      { time: 65, state: "warmth", shot: "TWO_SHOT", cameraZoom: 1.1, cameraX: 5, cameraY: -5 },
      { time: 140, state: "peak", shot: "MEDIUM", cameraZoom: 1.15, cameraX: 12, cameraY: -8 },
      { time: 210, state: "transition", shot: "SILHOUETTE_SHOT", cameraZoom: 1.0, cameraX: 0, cameraY: 0 },
    ],
    audioSrc: "/audio/01-pehli-dafa.mp3",
    tempo: 76,
  },

  // =========================================================================
  // 02 — TERE SANG YAARA (Atif Aslam) — Your presence
  // =========================================================================
  {
    id: 2,
    actId: 1,
    actTitle: "The First Glance",
    actRoman: "02",
    title: "Tere Sang Yaara",
    artist: "Atif Aslam",
    movie: "Rustom",
    year: "2016",
    emotion: "Your Presence",
    shortEmotion: "Your presence",
    quote: "Some people make ordinary moments feel a little more beautiful.",
    genieNarration: "Warm amber twilight and glowing palace lanterns ✨",
    sceneDescription: "Golden palace lights glow across the marble terrace as fireflies dance gently in the evening breeze.",
    weather: "FIRELIGHT",
    environmentType: "market",
    actParticles: "petals",
    genieMood: "HAPPY",
    geniePosition: "lamp",
    fireflyIntensity: 0.65,
    lanternIntensity: 0.75,
    moonIntensity: 0.75,
    carpetVisibility: 0.0,
    colorGrade: {
      name: "Warm Amber & Violet",
      ambient: "rgba(20, 10, 30, 0.65)",
      rimLight: "rgba(251, 191, 36, 0.45)",
    },
    themeColor: {
      primary: "#F59E0B",
      accent: "#FDE68A",
      glow: "rgba(245, 158, 11, 0.4)",
      skyTop: "#0F0A1C",
      skyBottom: "#2E1538",
    },
    sceneTimeline: [
      { time: 0, state: "intro", shot: "WIDE", cameraZoom: 1.0, cameraX: 0, cameraY: 0 },
      { time: 22, state: "notice", shot: "TWO_SHOT", cameraZoom: 1.08, cameraX: 8, cameraY: -4 },
      { time: 80, state: "warmth", shot: "MEDIUM", cameraZoom: 1.15, cameraX: 10, cameraY: -6 },
      { time: 155, state: "peak", shot: "TWO_SHOT", cameraZoom: 1.2, cameraX: 6, cameraY: -8 },
      { time: 225, state: "transition", shot: "WIDE", cameraZoom: 1.02, cameraX: 0, cameraY: 0 },
    ],
    audioSrc: "/audio/02-tere-sang-yaara.mp3",
    tempo: 84,
  },

  // =========================================================================
  // 03 — HUMSAFAR (Akhil Sachdeva) — Getting to know you
  // =========================================================================
  {
    id: 3,
    actId: 2,
    actTitle: "The Way I See You",
    actRoman: "03",
    title: "Humsafar",
    artist: "Akhil Sachdeva, Mansheel Gujral",
    movie: "Badrinath Ki Dulhania",
    year: "2017",
    emotion: "Getting to Know You",
    shortEmotion: "Getting to know you",
    quote: "I don't know your whole story yet. Maybe that's what makes discovering you beautiful.",
    genieNarration: "Palace pathways bathed in soft starlight and golden glow ✨",
    sceneDescription: "Characters moving along the tranquil palace terrace pathways as soft lanterns illuminate the night.",
    weather: "STAR_RAIN",
    environmentType: "breeze",
    actParticles: "petals",
    genieMood: "HAPPY",
    geniePosition: "lamp",
    fireflyIntensity: 0.6,
    lanternIntensity: 0.8,
    moonIntensity: 0.8,
    carpetVisibility: 0.0,
    colorGrade: {
      name: "Soft Blue & Gold",
      ambient: "rgba(10, 15, 35, 0.65)",
      rimLight: "rgba(253, 230, 138, 0.4)",
    },
    themeColor: {
      primary: "#60A5FA",
      accent: "#FDE68A",
      glow: "rgba(96, 165, 250, 0.35)",
      skyTop: "#080C1E",
      skyBottom: "#1E2749",
    },
    sceneTimeline: [
      { time: 0, state: "intro", shot: "WIDE", cameraZoom: 1.0, cameraX: 0, cameraY: 0 },
      { time: 20, state: "notice", shot: "TWO_SHOT", cameraZoom: 1.06, cameraX: 6, cameraY: -3 },
      { time: 75, state: "connection", shot: "MEDIUM", cameraZoom: 1.14, cameraX: 8, cameraY: -6 },
      { time: 160, state: "peak", shot: "TWO_SHOT", cameraZoom: 1.18, cameraX: 5, cameraY: -6 },
      { time: 220, state: "transition", shot: "WIDE", cameraZoom: 1.0, cameraX: 0, cameraY: 0 },
    ],
    audioSrc: "/audio/03-humsafar.mp3",
    tempo: 80,
  },

  // =========================================================================
  // 04 — HAWAYEIN (Arijit Singh) — Thoughts of you
  // =========================================================================
  {
    id: 4,
    actId: 2,
    actTitle: "The Way I See You",
    actRoman: "04",
    title: "Hawayein",
    artist: "Arijit Singh",
    movie: "Jab Harry Met Sejal",
    year: "2017",
    emotion: "Thoughts of You",
    shortEmotion: "Thoughts of you",
    quote: "It's funny how someone can quietly find their way into your thoughts.",
    genieNarration: "A gentle desert breeze carrying whispers of stardust ✨",
    sceneDescription: "Strong gentle breeze rustles silks and blossoms along the palace terrace under a deep cyan-blue sky.",
    weather: "BREEZE",
    environmentType: "breeze",
    actParticles: "petals",
    genieMood: "HAPPY",
    geniePosition: "lamp",
    fireflyIntensity: 0.7,
    lanternIntensity: 0.75,
    moonIntensity: 0.8,
    carpetVisibility: 0.0,
    colorGrade: {
      name: "Blue & Teal Wind",
      ambient: "rgba(10, 20, 35, 0.6)",
      rimLight: "rgba(45, 212, 191, 0.4)",
    },
    themeColor: {
      primary: "#2DD4BF",
      accent: "#FDE68A",
      glow: "rgba(45, 212, 191, 0.4)",
      skyTop: "#071324",
      skyBottom: "#133E4D",
    },
    sceneTimeline: [
      { time: 0, state: "intro", shot: "WIDE", cameraZoom: 1.0, cameraX: 0, cameraY: 0 },
      { time: 24, state: "notice", shot: "OVER_THE_SHOULDER", cameraZoom: 1.08, cameraX: 8, cameraY: -4 },
      { time: 85, state: "warmth", shot: "TWO_SHOT", cameraZoom: 1.15, cameraX: 6, cameraY: -6 },
      { time: 165, state: "peak", shot: "MEDIUM", cameraZoom: 1.2, cameraX: 10, cameraY: -8 },
      { time: 230, state: "transition", shot: "SILHOUETTE_SHOT", cameraZoom: 1.02, cameraX: 0, cameraY: 0 },
    ],
    audioSrc: "/audio/04-hawayein.mp3",
    tempo: 96,
  },

  // =========================================================================
  // 05 — ENNA SONA (Arijit Singh) — Your beauty
  // =========================================================================
  {
    id: 5,
    actId: 3,
    actTitle: "Beauty Beyond Appearance",
    actRoman: "05",
    title: "Enna Sona",
    artist: "Arijit Singh",
    movie: "OK Jaanu",
    year: "2017",
    emotion: "Your Beauty",
    shortEmotion: "Your beauty",
    quote: "Some beauty asks to be noticed. Yours simply is.",
    genieNarration: "Soft golden palace garden illuminated by glowing blossoms ✨",
    sceneDescription: "Soft golden palace garden with luminous flowers, warm lanterns, and gentle reflections in the oasis pool.",
    weather: "GOLDEN_DUST",
    environmentType: "blooming",
    actParticles: "petals",
    genieMood: "MAGIC",
    geniePosition: "lamp",
    fireflyIntensity: 0.85,
    lanternIntensity: 0.9,
    moonIntensity: 0.85,
    carpetVisibility: 0.0,
    colorGrade: {
      name: "Warm Cream & Gold",
      ambient: "rgba(30, 20, 10, 0.6)",
      rimLight: "rgba(254, 240, 138, 0.5)",
    },
    themeColor: {
      primary: "#FBBF24",
      accent: "#FDE68A",
      glow: "rgba(251, 191, 36, 0.45)",
      skyTop: "#1A1006",
      skyBottom: "#452A12",
    },
    sceneTimeline: [
      { time: 0, state: "intro", shot: "WIDE", cameraZoom: 1.0, cameraX: 0, cameraY: 0 },
      { time: 18, state: "notice", shot: "MEDIUM", cameraZoom: 1.12, cameraX: 8, cameraY: -5 },
      { time: 70, state: "warmth", shot: "CLOSE_UP", cameraZoom: 1.22, cameraX: 12, cameraY: -8 },
      { time: 150, state: "peak", shot: "TWO_SHOT", cameraZoom: 1.16, cameraX: 6, cameraY: -6 },
      { time: 215, state: "transition", shot: "WIDE", cameraZoom: 1.0, cameraX: 0, cameraY: 0 },
    ],
    audioSrc: "/audio/05-enna-sona.mp3",
    tempo: 82,
  },

  // =========================================================================
  // 06 — NAZM NAZM (Arko) — The little things
  // =========================================================================
  {
    id: 6,
    actId: 3,
    actTitle: "Beauty Beyond Appearance",
    actRoman: "06",
    title: "Nazm Nazm",
    artist: "Arko",
    movie: "Bareilly Ki Barfi",
    year: "2017",
    emotion: "The Little Things",
    shortEmotion: "The little things",
    quote: "Some people are beautiful in photographs. Somehow, you make ordinary moments beautiful too.",
    genieNarration: "A delicate, quiet garden touched by soft rose moonlight ✨",
    sceneDescription: "Quiet delicate terrace garden with soft evening rose tones, warm moonlight, and gentle rippling water reflections.",
    weather: "MIST",
    environmentType: "breeze",
    actParticles: "petals",
    genieMood: "QUIET",
    geniePosition: "lamp",
    fireflyIntensity: 0.65,
    lanternIntensity: 0.7,
    moonIntensity: 0.8,
    carpetVisibility: 0.0,
    colorGrade: {
      name: "Soft Rose & Lavender",
      ambient: "rgba(25, 12, 28, 0.6)",
      rimLight: "rgba(244, 114, 182, 0.4)",
    },
    themeColor: {
      primary: "#F472B6",
      accent: "#E879F9",
      glow: "rgba(244, 114, 182, 0.35)",
      skyTop: "#170A20",
      skyBottom: "#3D1A45",
    },
    sceneTimeline: [
      { time: 0, state: "intro", shot: "WIDE", cameraZoom: 1.0, cameraX: 0, cameraY: 0 },
      { time: 20, state: "notice", shot: "MEDIUM", cameraZoom: 1.1, cameraX: 6, cameraY: -4 },
      { time: 80, state: "warmth", shot: "CLOSE_UP", cameraZoom: 1.2, cameraX: 10, cameraY: -7 },
      { time: 160, state: "peak", shot: "TWO_SHOT", cameraZoom: 1.14, cameraX: 5, cameraY: -5 },
      { time: 220, state: "transition", shot: "WIDE", cameraZoom: 1.0, cameraX: 0, cameraY: 0 },
    ],
    audioSrc: "/audio/06-nazm-nazm.mp3",
    tempo: 78,
  },

  // =========================================================================
  // 07 — DIL DIYAN GALLAN (Atif Aslam) — Things worth saying
  // =========================================================================
  {
    id: 7,
    actId: 4,
    actTitle: "The Little Things",
    actRoman: "07",
    title: "Dil Diyan Gallan",
    artist: "Atif Aslam",
    movie: "Tiger Zinda Hai",
    year: "2017",
    emotion: "Things Worth Saying",
    shortEmotion: "Things worth saying",
    quote: "There are things that are easier to say through a song.",
    genieNarration: "Floating lanterns rising beneath a majestic starry canopy ✨",
    sceneDescription: "Majestic moonlit palace terrace as luminous lanterns float upward toward a star-filled celestial sky.",
    weather: "FIRELIGHT",
    environmentType: "lantern-warm",
    actParticles: "sacred_cosmic",
    genieMood: "MAGIC",
    geniePosition: "lamp",
    fireflyIntensity: 0.9,
    lanternIntensity: 0.95,
    moonIntensity: 0.95,
    carpetVisibility: 0.0,
    colorGrade: {
      name: "Deep Blue & Warm Gold",
      ambient: "rgba(10, 15, 30, 0.65)",
      rimLight: "rgba(251, 191, 36, 0.5)",
    },
    themeColor: {
      primary: "#F59E0B",
      accent: "#38BDF8",
      glow: "rgba(245, 158, 11, 0.45)",
      skyTop: "#080E24",
      skyBottom: "#1B2A5E",
    },
    sceneTimeline: [
      { time: 0, state: "intro", shot: "WIDE", cameraZoom: 1.0, cameraX: 0, cameraY: 0 },
      { time: 22, state: "notice", shot: "TWO_SHOT", cameraZoom: 1.08, cameraX: 6, cameraY: -4 },
      { time: 85, state: "warmth", shot: "MEDIUM", cameraZoom: 1.16, cameraX: 8, cameraY: -6 },
      { time: 170, state: "peak", shot: "TWO_SHOT", cameraZoom: 1.22, cameraX: 5, cameraY: -7 },
      { time: 240, state: "transition", shot: "SILHOUETTE_SHOT", cameraZoom: 1.02, cameraX: 0, cameraY: 0 },
    ],
    audioSrc: "/audio/07-dil-diyan-gallan.mp3",
    tempo: 84,
  },

  // =========================================================================
  // 08 — GERUA (Arijit Singh) — A cinematic feeling
  // =========================================================================
  {
    id: 8,
    actId: 4,
    actTitle: "The Little Things",
    actRoman: "08",
    title: "Gerua",
    artist: "Arijit Singh, Antara Mitra",
    movie: "Dilwale",
    year: "2015",
    emotion: "A Cinematic Feeling",
    shortEmotion: "A cinematic feeling",
    quote: "Somehow, when I think of you, even ordinary moments begin to feel like scenes from a beautiful story.",
    genieNarration: "The grand flying carpet soars across golden sunset clouds ✨",
    sceneDescription: "Breathtaking cinematic landscape as sunset clouds glow in orange, magenta, and gold above the palace panorama.",
    weather: "GOLDEN_DUST",
    environmentType: "horizon",
    actParticles: "doves_sunrise",
    genieMood: "HAPPY",
    geniePosition: "lamp",
    fireflyIntensity: 0.95,
    lanternIntensity: 0.9,
    moonIntensity: 0.6,
    carpetVisibility: 1.0,
    colorGrade: {
      name: "Orange, Magenta & Sunset Gold",
      ambient: "rgba(40, 15, 25, 0.55)",
      rimLight: "rgba(249, 115, 22, 0.55)",
    },
    themeColor: {
      primary: "#F97316",
      accent: "#E11D48",
      glow: "rgba(249, 115, 22, 0.5)",
      skyTop: "#2D0A24",
      skyBottom: "#731B3F",
    },
    sceneTimeline: [
      { time: 0, state: "intro", shot: "EXTREME_WIDE", cameraZoom: 0.95, cameraX: 0, cameraY: 0 },
      { time: 25, state: "notice", shot: "AERIAL_SHOT", cameraZoom: 1.05, cameraX: -5, cameraY: 5 },
      { time: 90, state: "warmth", shot: "TWO_SHOT", cameraZoom: 1.15, cameraX: 5, cameraY: -5 },
      { time: 180, state: "peak", shot: "AERIAL_SHOT", cameraZoom: 1.25, cameraX: 0, cameraY: 0 },
      { time: 260, state: "transition", shot: "EXTREME_WIDE", cameraZoom: 1.0, cameraX: 0, cameraY: 0 },
    ],
    audioSrc: "/audio/08-gerua.mp3",
    tempo: 90,
  },

  // =========================================================================
  // 09 — TERA CHEHRA (Arijit Singh) — Admiration
  // =========================================================================
  {
    id: 9,
    actId: 5,
    actTitle: "Just a Dedication",
    actRoman: "09",
    title: "Tera Chehra",
    artist: "Arijit Singh",
    movie: "Sanam Teri Kasam",
    year: "2016",
    emotion: "Deep Admiration",
    shortEmotion: "Admiration",
    quote: "I could probably describe a hundred things about you. And still feel like I missed something.",
    genieNarration: "A peaceful night beneath a colossal silver moon ✨",
    sceneDescription: "Quiet intimate night focusing on Princess Jasmine beneath a luminous full moon with gentle starlight.",
    weather: "CLEAR_NIGHT",
    environmentType: "midnight",
    actParticles: "sacred_cosmic",
    genieMood: "OBSERVING",
    geniePosition: "lamp",
    fireflyIntensity: 0.5,
    lanternIntensity: 0.6,
    moonIntensity: 1.0,
    carpetVisibility: 0.0,
    colorGrade: {
      name: "Midnight Blue & Silver Portrait",
      ambient: "rgba(5, 10, 25, 0.7)",
      rimLight: "rgba(186, 230, 253, 0.45)",
    },
    themeColor: {
      primary: "#38BDF8",
      accent: "#E0F2FE",
      glow: "rgba(56, 189, 248, 0.4)",
      skyTop: "#020718",
      skyBottom: "#0B1936",
    },
    sceneTimeline: [
      { time: 0, state: "intro", shot: "WIDE", cameraZoom: 1.0, cameraX: 0, cameraY: 0 },
      { time: 20, state: "notice", shot: "MEDIUM", cameraZoom: 1.1, cameraX: 6, cameraY: -4 },
      { time: 75, state: "warmth", shot: "CLOSE_UP", cameraZoom: 1.2, cameraX: 10, cameraY: -7 },
      { time: 155, state: "peak", shot: "MEDIUM", cameraZoom: 1.15, cameraX: 7, cameraY: -5 },
      { time: 220, state: "transition", shot: "SILHOUETTE_SHOT", cameraZoom: 1.0, cameraX: 0, cameraY: 0 },
    ],
    audioSrc: "/audio/09-tera-chehra.mp3",
    tempo: 76,
  },

  // =========================================================================
  // 10 — JEENA JEENA (Atif Aslam) — Unexpectedly special (Finale)
  // =========================================================================
  {
    id: 10,
    actId: 5,
    actTitle: "Just a Dedication",
    actRoman: "10",
    title: "Jeena Jeena",
    artist: "Atif Aslam",
    movie: "Badlapur",
    year: "2015",
    emotion: "Unexpectedly Special",
    shortEmotion: "Unexpectedly special",
    quote: "I don't know when it happened. I only know that meeting you made these days a little more beautiful.",
    genieNarration: "The grand cinematic dawn finale dedicated to Jasmine ✨",
    sceneDescription: "Night turns gracefully into dawn — blue to purple, pink, orange, and radiant sunrise gold over Agrabah.",
    weather: "SUNRISE",
    environmentType: "grand-finale",
    actParticles: "doves_sunrise",
    genieMood: "HAPPY",
    geniePosition: "lamp",
    fireflyIntensity: 1.0,
    lanternIntensity: 1.0,
    moonIntensity: 0.3,
    carpetVisibility: 0.5,
    colorGrade: {
      name: "Purple, Pink & Sunrise Gold",
      ambient: "rgba(35, 10, 15, 0.5)",
      rimLight: "rgba(251, 191, 36, 0.6)",
    },
    themeColor: {
      primary: "#F59E0B",
      accent: "#FEF08A",
      glow: "rgba(245, 158, 11, 0.55)",
      skyTop: "#331206",
      skyBottom: "#853108",
    },
    sceneTimeline: [
      { time: 0, state: "intro", shot: "WIDE", cameraZoom: 1.0, cameraX: 0, cameraY: 0 },
      { time: 30, state: "notice", shot: "TWO_SHOT", cameraZoom: 1.1, cameraX: 5, cameraY: -4 },
      { time: 90, state: "warmth", shot: "MEDIUM", cameraZoom: 1.18, cameraX: 8, cameraY: -6 },
      { time: 170, state: "peak", shot: "AERIAL_SHOT", cameraZoom: 1.25, cameraX: 0, cameraY: 0 },
      { time: 240, state: "transition", shot: "EXTREME_WIDE", cameraZoom: 0.95, cameraX: 0, cameraY: 0 },
    ],
    audioSrc: "/audio/10-jeena-jeena.mp3",
    tempo: 78,
  },
];
