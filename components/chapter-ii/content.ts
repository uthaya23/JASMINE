/**
 * Every word of Chapter II lives here, so the story can be personalised
 * without touching any component. The voice is Aladdin, speaking to Jasmine.
 */

export type PartId =
  | "beginning"
  | "little-world"
  | "same-sky"
  | "adore"
  | "adventures"
  | "always";

export interface PartMeta {
  id: PartId;
  numeral: string;
  title: string;
  /** Short line shown on the carpet transition card. */
  whisper: string;
  /** Moon illumination (0–1) while this part is on screen. */
  moon: number;
}

export const PARTS: PartMeta[] = [
  { id: "beginning", numeral: "I", title: "The Beginning of Us", whisper: "Where two threads met", moon: 0.18 },
  { id: "little-world", numeral: "II", title: "Your Little World", whisper: "The small things, which were never small", moon: 0.34 },
  { id: "same-sky", numeral: "III", title: "Under the Same Sky", whisper: "Two windows, one sky", moon: 0.5 },
  { id: "adore", numeral: "IV", title: "The Things I Adore About You", whisper: "A few reasons, hidden in the stars", moon: 0.68 },
  { id: "adventures", numeral: "V", title: "Our Unwritten Adventures", whisper: "A map that is mostly empty, on purpose", moon: 0.85 },
  { id: "always", numeral: "VI", title: "Always Choosing You", whisper: "The page that turns, not ends", moon: 1 },
];

export const OPENING = {
  lines: [
    "Once upon a time, two hearts found each other.",
    "And somewhere between distance and dreams,",
    "a new story began.",
  ],
  chapter: "Chapter II",
  title: "The World We Are Creating",
  dedication: "For Jasmine. Every word of this is yours.",
  question: "Do you trust me?",
  answer: "Yes",
  musicLabel: "Let our songs play along the way",
  resume: "Continue from Part",
};

export const BEGINNING = {
  intro:
    "Before there was an us, there was a conversation. Then another. Then a hundred small ones that refused to end at a sensible hour.",
  instruction: "Pull the thread",
  milestones: [
    { at: 0.18, text: "It began as friendship. Easy, unhurried, the kind that never announces itself." },
    { at: 0.42, text: "Then came the conversations that started with nothing in particular and ended with the sky already turning light." },
    { at: 0.68, text: "Somewhere in there, without asking my permission, you became the first person I wanted to tell everything to." },
    { at: 0.97, text: "And on the twenty-fourth of August, two threads became one." },
  ],
  date: { day: "24", month: "August" },
  closing:
    "I didn't fall for you in a single moment. I found my way to you one conversation at a time, until there was nowhere else I'd rather be.",
  windowAlt: "Aladdin and Jasmine, face to face on her balcony",
};

export const LITTLE_WORLD = {
  intro: "Grand gestures are easy to write about. But the truth is, I fell for the small things.",
  instruction: "Rub the lamp",
  instructionButton: "Rub the lamp",
  things: [
    "The way you tease me, then laugh at your own joke before I've even replied.",
    "Voice notes that begin with “okay, listen” and end ten minutes later.",
    "The good night that somehow turns into another hour of talking.",
    "How you remember tiny things I said in passing, days after I've forgotten them.",
    "Your real laugh. The one that catches you by surprise.",
    "The way you ask if I've eaten, as if it's the most important question in the world. To you, it is.",
  ],
  hidden:
    "And my favourite little thing of all: this small, silly, beautiful world belongs to just the two of us.",
  pairAlt: "Aladdin and Jasmine laughing together",
};

export const SAME_SKY = {
  intro: "There are miles between your window and mine. I won't pretend they aren't there. But look up.",
  instructionHers: "Touch the star above your window",
  instructionMine: "Now touch the star above mine",
  herLabel: "Your window",
  myLabel: "My window",
  afterJourney: [
    "Every night we fall asleep under the very same sky.",
    "The moon you see is the one I'm looking at.",
  ],
  closing: "Distance is only the wall between two windows. And the carpet already knows the way.",
  herAlt: "Jasmine on her balcony, looking out over her city at night",
  myAlt: "Aladdin on his magic carpet, looking up at the sky",
};

export const ADORE = {
  intro: "I tried counting the reasons once. I ran out of night before I ran out of reasons. So I hid a few of them in the sky for you.",
  instruction: "Find the stars that shine a little brighter",
  reasons: [
    "Your kindness. The quiet kind, that never asks to be noticed.",
    "How honest you are, even when it would be easier not to be.",
    "The way your mind works: curious, stubborn, brilliant, and entirely your own.",
    "You make ordinary days feel like something worth remembering.",
    "How safe I feel telling you things I have never said out loud.",
    "Your strength. You carry so much, and still you make room for everyone else.",
    "You were never a princess to be won. You are a whole world to be known.",
  ],
  complete: "Seven stars. One name. And these are only the reasons that fit in one sky.",
  coupleAlt: "Jasmine resting her head on Aladdin's shoulder as he looks up at the stars",
};

export interface Adventure {
  id: string;
  name: string;
  dream: string;
  /** Position on the 400×560 map. */
  x: number;
  y: number;
  icon: "door" | "rain" | "road" | "sunrise" | "kitchen" | "sunday" | "unknown";
}

export const ADVENTURES = {
  intro: "Every map I have ever loved had empty places on it. Here is ours: mostly empty, and I have never been more excited about anything.",
  instruction: "Choose a place on the map",
  mapTitle: "A Map of Places We Haven't Been Yet",
  places: [
    { id: "hello", name: "The First Hello in Person", icon: "door", x: 92, y: 470,
      dream: "One day there will be no screen between us. I have rehearsed that moment a thousand times, and I already know I'll forget every line." },
    { id: "rain", name: "The Chai Stall in the Rain", icon: "rain", x: 268, y: 418,
      dream: "One day we'll wait out a downpour under a tin roof. Two cups of chai, nowhere to be, and no reason to hurry home." },
    { id: "road", name: "The Long Drive", icon: "road", x: 120, y: 330,
      dream: "One day it will be our playlist, a road with no hurry, and you choosing every song while pretending you aren't." },
    { id: "sunrise", name: "The Sunrise We Stay Up For", icon: "sunrise", x: 300, y: 262,
      dream: "One day we'll stay up talking like we always do, except this time we'll watch the sky turn light from the same place." },
    { id: "kitchen", name: "The Kitchen Disaster", icon: "kitchen", x: 90, y: 196,
      dream: "One day we'll attempt something far too ambitious for dinner, fail spectacularly, and laugh until it doesn't matter." },
    { id: "sunday", name: "An Ordinary Sunday", icon: "sunday", x: 236, y: 140,
      dream: "One day the most extraordinary thing will be how ordinary it is: a slow morning, you, me, and no goodbye at the end of it." },
    { id: "uncharted", name: "Here Be Adventures", icon: "unknown", x: 330, y: 62,
      dream: "Some of the best places aren't on this map yet. We haven't imagined them. We'll draw them together." },
  ] as Adventure[],
  complete: "Seven places. Thousands more we haven't thought of. I want all of them with you.",
};

export const FINALE = {
  intro: "Look how far we have come tonight.",
  constellation: "Six moments. One jasmine flower, drawn in the only sky that is ours.",
  sealHint: "Break the seal",
  letter: {
    greeting: "My Jasmine,",
    paragraphs: [
      "If Chapter I was the story of how I found you, Chapter II is the story of what we are building. Slowly, carefully, and with far more laughter than I ever expected.",
      "I know distance has its hard nights. There will be more of them: calls that drop, days that feel too long, evenings when the miles feel heavier than usual. I am not writing to promise you that it will always be easy. I am writing to promise you that it will always be you.",
      "On the good days and on the ordinary ones. On the days we tease each other senseless, and on the days we only need to hear each other breathe on the other end of a call. I choose you. Not once, but every morning, again and again, and gladly.",
      "There are so many pages left. Conversations we haven't had. Places we haven't been. Small arguments we will laugh about later. Memories that are already waiting for us somewhere up ahead.",
      "This chapter doesn't end here. It only turns the page.",
    ],
    signoff: "Always yours,",
    signature: "Aladdin",
  },
  turnPage: "Turn the page",
  nextChapter: "Chapter III",
  invitation: "Not written yet. Shall we write it together?",
  firstLinePrompt: "The first line is yours",
  firstLinePlaceholder: "Chapter III begins with…",
  send: "Send it to Aladdin",
  shareTitle: "Chapter III, the first line",
  copied: "Copied. Paste it into your next message to him.",
  replay: "Read Chapter II again",
  backToOne: "Return to Chapter I",
};

export const UI = {
  continue: "Continue the journey",
  skip: "Skip this moment",
  backToChapterOne: "Chapter I",
};
