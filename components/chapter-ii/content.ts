/**
 * Every word of Chapter II lives here. The voice is Aladdin, writing to Jasmine.
 *
 * Rule for this file: every personal detail must come from what Aladdin has
 * shared. Comments marked "Source:" say where each one comes from. Her quoted
 * words are kept exactly as she wrote them, spelling included. Nothing in here
 * may be attributed to her unless she actually said it.
 */

export type PartId = "first-day" | "our-language" | "two-worlds" | "her" | "waiting" | "choosing";

export interface PartMeta {
  id: PartId;
  numeral: string;
  title: string;
  /** Line on the carpet transition card, written to lead into this part's song. */
  whisper: string;
  /** Moon illumination (0–1) while this part is on screen. */
  moon: number;
}

export const PARTS: PartMeta[] = [
  { id: "first-day", numeral: "I", title: "The Day Our Two Worlds Became One", whisper: "24 August", moon: 0.18 },
  { id: "our-language", numeral: "II", title: "Our Little Language", whisper: "The smallest things about you make my whole world feel special", moon: 0.34 },
  { id: "two-worlds", numeral: "III", title: "Two Worlds, One Us", whisper: "Some nights, I simply miss you", moon: 0.5 },
  { id: "her", numeral: "IV", title: "The Girl Behind the Name", whisper: "Everything I feel for you, placed gently in your care", moon: 0.68 },
  { id: "waiting", numeral: "V", title: "The Moments Still Waiting for Us", whisper: "Everything I dream of doing one day, I dream of doing with you", moon: 0.85 },
  { id: "choosing", numeral: "VI", title: "I Would Still Choose Our Story", whisper: "Quietly, and without a doubt: I want my future to have you in it", moon: 1 },
];

/* ------------------------------------------------------------------ */
/* Opening                                                             */
/* Source: the opening text Aladdin wrote, split into three beats.     */
/* ------------------------------------------------------------------ */
export const OPENING = {
  beats: [
    ["We found each other.", "We chose each other."],
    ["And somewhere between two different worlds, two different languages and countless little moments,", "we made a world of our own."],
    ["This is not where our love begins.", "This is where another beautiful chapter of it unfolds."],
  ],
  chapter: "Chapter II · The World We Are Creating",
  title: "And Our Story Goes On…",
  dedicationTo: "For my Jasmine.",
  dedicationFrom: "From your Aladdin.",
  begin: "Open this chapter",
  tapHint: "Tap to continue",
  musicLabel: "Let our songs play along the way",
  resume: "Continue from Part",
  windowAlt: "Jasmine resting her head on Aladdin's shoulder",
};

/* ------------------------------------------------------------------ */
/* Part I — The Day Our Two Worlds Became One                          */
/* Source: 24 August is the first day of their love. The circumstances */
/* of the day are deliberately not described.                          */
/* ------------------------------------------------------------------ */
export const FIRST_DAY = {
  intro: "Some dates become special because of what happened on them.",
  instruction: "Bring the two threads together",
  milestones: [
    { at: 0.25, text: "Two lives, each with its own language, its own place, its own everyday." },
    { at: 0.55, text: "And then there are dates that quietly change the meaning of every day that follows." },
    { at: 0.82, text: "For us, it is the twenty-fourth of August." },
  ],
  date: { day: "24", month: "August" },
  closing: "I don't need a kingdom to remember it. I just need to remember that this is where our story became ours.",
  labelMine: "my world",
  labelYours: "your world",
  windowAlt: "Aladdin and Jasmine, face to face",
};

/* ------------------------------------------------------------------ */
/* Part II — Our Little Language                                       */
/* These three envelope messages are written by Aladdin to Jasmine.   */
/* They are romantic notes, not quotations attributed to Jasmine.      */
/* ------------------------------------------------------------------ */
export const OUR_LANGUAGE = {
  intro: "Maybe we don't always speak the same language. But somehow, you found a way to call me yours.",
  instruction: "Open a letter",
  letters: [
    {
      id: "morning",
      label: "A little confession",
      words: "Of all the unexpected things life brought me, finding you is the one I'll always be grateful for.",
      reflection: "And suddenly, an ordinary morning feels different.",
    },
    {
      id: "prince",
      label: "The thought I keep coming back to",
      words: "I wish you knew how often a little thought of you turns an ordinary moment into my favourite one.",
      reflection: "Your prince. Of all the names in this story, that is the one I hold closest.",
    },
    {
      id: "overthink",
      label: "Until we're together",
      words: "Until the day I can hold your hand instead of missing it, I'll keep finding a thousand little ways to make you feel loved.",
      reflection: "Five words, and my mind finally goes quiet.",
    },
  ],
  sealAria: (n: number) => `Letter ${n}, still sealed`,
  closing: "Aladdin and Jasmine. Prince and princess. Names from a fairytale that became a language only the two of us speak.",
  pairAlt: "Aladdin and Jasmine smiling together",
};

/* ------------------------------------------------------------------ */
/* Part III — Two Worlds, One Us                                       */
/* Source: he is Tamil, she is from Odisha, they are long-distance,    */
/* and he has been learning Hindi and Odia expressions for her.        */
/* Only the names of the languages are shown (in their own scripts),   */
/* never phrases she has not verified.                                 */
/* ------------------------------------------------------------------ */
export const TWO_WORLDS = {
  intro: "You belong to a world I am still learning. I come from a world that is different from yours.",
  instructionMine: "Touch the star above my window",
  instructionYours: "Now the star above yours",
  myLabel: "My world",
  yourLabel: "Your world",
  stars: {
    mine: { script: "தமிழ்", name: "Tamil" },
    yours: { script: "ଓଡ଼ିଆ", name: "Odia" },
    between: { script: "हिन्दी", name: "Hindi" },
  },
  afterMine: "Different languages.",
  afterYours: "Different places. Different everyday lives. And some nights, I just miss you.",
  journey: "And yet, I wanted to understand your words. So I started learning the little expressions that could bring me closer to you.",
  closing: "Maybe love is also this: making an effort to understand a world that is not your own.",
  learningLabel: "the words I'm learning",
  myAlt: "Aladdin on his magic carpet, looking up at the sky",
  yourAlt: "Jasmine on her balcony, looking out over her city at night",
};

/* ------------------------------------------------------------------ */
/* Part IV — The Girl Behind the Name                                  */
/* Source: her words "I'm just a normal girl", and Aladdin's text on   */
/* loving the real person. The seven stars only use themes he gave:    */
/* her individuality, her affectionate words, the effort to understand */
/* each other, and their names. No personality traits are invented.   */
/* ------------------------------------------------------------------ */
export const THE_GIRL = {
  quote: "I'm just a normal girl",
  intro: "You once reminded me that you are just a normal girl. And maybe that's something I should always remember.",
  instruction: "Seven stars, seven small truths",
  reasons: [
    "That you are your own person, with your own thoughts and your own way of seeing things.",
    "That you call me your Aladdin, and I get to call you my Jasmine.",
    "That one message from you can change the whole shape of my morning.",
    "That when my thoughts run ahead of me, you tell me not to overthink.",
    "That your world is one I get to keep learning, one word at a time.",
    "That you reminded me you are just a normal girl. It made me love the real you even more.",
    "That the more I know you, the more there is to discover.",
  ],
  passage: [
    "I don't want to love an imaginary princess.",
    "I want to love Jasmine.",
    "Not an idea. Not an expectation. Not someone who has to be perfect.",
    "Just you.",
    "The girl who has her own thoughts, her own feelings, her own little world.",
    "And the person I want to keep discovering.",
  ],
  jasmineAlt: "Jasmine standing alone beneath the stars",
};

/* ------------------------------------------------------------------ */
/* Part V — The Moments Still Waiting for Us                           */
/* Source: the Chennai surprise is a real memory. Its date, events,    */
/* who surprised whom, and reactions are deliberately not described.   */
/* The five future hopes are the ones Aladdin listed; they are hopes,  */
/* not plans or places.                                                */
/* ------------------------------------------------------------------ */
export interface Moment {
  id: string;
  name: string;
  text: string;
  kind: "memory" | "hope";
  /** Position on the 400×560 map. */
  x: number;
  y: number;
  icon: "memory" | "journey" | "places" | "ordinary" | "worlds" | "ours";
}

export const MOMENTS = {
  intro: "Some moments are not just remembered. They become part of the story we carry with us.",
  instruction: "Begin with the memory we already share",
  instructionAfterMemory: "Now the moments still waiting ahead of us",
  mapTitle: "Our Map of Moments",
  memoryTag: "A memory",
  hopeTag: "One day",
  memoryScript: "சென்னை",
  moments: [
    { id: "chennai", kind: "memory", name: "The Chennai Surprise", icon: "memory", x: 84, y: 476,
      text: "Already ours. A moment we don't just remember; we carry it with us." },
    { id: "journey", kind: "hope", name: "A Journey Together", icon: "journey", x: 250, y: 410,
      text: "Somewhere ahead, a journey with you beside me for all of it." },
    { id: "places", kind: "hope", name: "New Places", icon: "places", x: 112, y: 318,
      text: "Places neither of us has seen yet, discovered together for the first time." },
    { id: "ordinary", kind: "hope", name: "An Ordinary Day", icon: "ordinary", x: 292, y: 246,
      text: "One whole ordinary day, from good morning to good night, without having to say goodbye." },
    { id: "worlds", kind: "hope", name: "Each Other's Worlds", icon: "worlds", x: 100, y: 168,
      text: "Your world and mine, explored side by side." },
    { id: "ours", kind: "hope", name: "Memories Only Ours", icon: "ours", x: 268, y: 96,
      text: "The memories that will belong only to us. We haven't made them yet." },
  ] as Moment[],
  complete: "And then there are moments still waiting ahead of us.",
};

/* ------------------------------------------------------------------ */
/* Part VI — I Would Still Choose Our Story                            */
/* Source: the letter Aladdin wrote, lightly edited for rhythm.        */
/* No promises are added beyond his own words.                         */
/* ------------------------------------------------------------------ */
export const FINALE = {
  intro: "Look how far our story has come.",
  constellation: "Six parts of one story, drawn into a jasmine flower.",
  sealHint: "Open my letter",
  letter: {
    greeting: "My Jasmine,",
    paragraphs: [
      "If there is one thing I want you to know, it is that I don't want our story to be only a beautiful fairytale.",
      "I want the real one.",
      "The one with two different backgrounds, two different languages, unexpected moments, silly little conversations, and a thousand things still left to discover.",
      "I love that you call me your Aladdin. I love that I get to call you my Jasmine.",
      "And I don't want this chapter to be the end of anything. I want more mornings, more conversations, more places to discover, and more ordinary days that somehow become special because we share them.",
      "24 August gave our story a date. I hope the days ahead give it countless more memories.",
    ],
    signoff: "Your",
    signature: "Aladdin",
  },
  turnPage: "Turn the page",
  nextChapter: "The Next Page",
  invitation: "It isn't written yet. That part is ours.",
  firstLinePrompt: "Write its first line, if you like",
  firstLinePlaceholder: "The next page begins with…",
  send: "Send it to your Aladdin",
  shareTitle: "The next page",
  shared: "On its way to your Aladdin.",
  copied: "Copied. Paste it into your next message to him.",
  copyFailed: "Couldn't copy automatically. Select the words above and send them to him.",
  replay: "Read Chapter II again",
  backToOne: "Return to Chapter I",
  flowerAria: "Six stars joined into the shape of a jasmine flower",
  carpetAlt: "Aladdin and Jasmine together on the magic carpet, beneath the stars",
  letterAria: "A letter from Aladdin",
};

export const UI = {
  continue: "Turn the page",
  skip: "Skip this moment",
  backToChapterOne: "Chapter I",
  partLabel: "Part",
};
