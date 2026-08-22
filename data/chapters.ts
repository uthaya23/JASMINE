export interface ActChapter {
  id: number;
  roman: string;
  title: string;
  subtitle: string;
  theme: string;
  songIds: number[];
  palette: {
    accent: string;
    ambient: string;
  };
}

export const ACTS_DATA: ActChapter[] = [
  {
    id: 1,
    roman: "ACT I",
    title: "The Beginning",
    subtitle: "When ordinary moments quietly turn into something special",
    theme: "Curiosity, first glances, and the quiet shift of a heart",
    songIds: [1, 2, 3, 4],
    palette: {
      accent: "#38BDF8",
      ambient: "from-sky-950 via-slate-900 to-indigo-950",
    },
  },
  {
    id: 2,
    roman: "ACT II",
    title: "Falling",
    subtitle: "The warmth of laughter, shared glances, and gentle longing",
    theme: "Playful affection, wind-carried whispers, and deep connection",
    songIds: [5, 6, 7, 8, 9],
    palette: {
      accent: "#F472B6",
      ambient: "from-purple-950 via-pink-950 to-indigo-950",
    },
  },
  {
    id: 3,
    roman: "ACT III",
    title: "Divine Love",
    subtitle: "Love that transcends time, words, and earthly measures",
    theme: "Sacred devotion inspired by timeless eternal bonds",
    songIds: [10, 11, 12],
    palette: {
      accent: "#F59E0B",
      ambient: "from-amber-950 via-purple-950 to-indigo-950",
    },
  },
  {
    id: 4,
    roman: "ACT IV",
    title: "Distance & Uncertainty",
    subtitle: "Understanding that even quiet rain and distance nourish the soul",
    theme: "Vulnerability, longing, gentle patience, and sweet return",
    songIds: [13, 14, 15, 16],
    palette: {
      accent: "#818CF8",
      ambient: "from-slate-950 via-blue-950 to-slate-900",
    },
  },
  {
    id: 5,
    roman: "ACT V",
    title: "Hope & Togetherness",
    subtitle: "Walking side by side into the golden dawn",
    theme: "Commitment, soaring dreams, and a journey that is just beginning",
    songIds: [17, 18, 19, 20],
    palette: {
      accent: "#FBBF24",
      ambient: "from-amber-950 via-rose-950 to-purple-950",
    },
  },
];
