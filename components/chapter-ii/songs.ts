import { PARTS, type PartId } from "./content";

/**
 * Music for Chapter II: one song for each of the six parts.
 *
 * Parts II–VI play the five songs chosen for them, from local files in
 * /public/audio/chapter 2/. Part I keeps its original cue: Iktara when its
 * file exists in /public/audio/chapter-ii/ (checked at build time in
 * app/chapter-ii/page.tsx), otherwise the stand-in, which is always shown
 * as a stand-in.
 *
 * If a song fails to load, the player says so and stops. It never quietly
 * swaps in a different song.
 */

export interface Track {
  id: string;
  title: string;
  artist: string;
  src: string;
  /** Set when this is a stand-in: the title of the chosen song it replaces for now. */
  standsInFor?: string;
}

export interface RequestedSong {
  slug: string;
  title: string;
  artist: string;
  film: string;
}

export interface SongCue {
  part: PartId;
  /** A song that plays directly from a local file. */
  track?: Track;
  /** A chosen song that may not be added yet, with the stand-in used until it is (Part I only). */
  requested?: RequestedSong;
  fallback?: Track;
}

/** Local song files for Parts II–VI. Spaces in the folder and file names are URL-encoded. */
const CH2 = (file: string) => encodeURI(`/audio/chapter 2/${file}`);

export const REQUESTED_DIR = "/audio/chapter-ii";

export const SONG_CUES: SongCue[] = [
  {
    part: "first-day",
    requested: { slug: "iktara", title: "Iktara", artist: "Kavita Seth, Amit Trivedi", film: "Wake Up Sid" },
    fallback: { id: "pehli-dafa", title: "Pehli Dafa", artist: "Atif Aslam", src: "/audio/01-pehli-dafa.mp3" },
  },
  {
    part: "our-language",
    track: { id: "heeriye", title: "Heeriye", artist: "Jasleen Royal, Arijit Singh", src: CH2("Heeriye Arijit Singh 320 Kbps.mp3") },
  },
  {
    part: "two-worlds",
    track: { id: "o-maahi", title: "O Maahi", artist: "Arijit Singh", src: CH2("O Maahi Dunki 320 Kbps.mp3") },
  },
  {
    part: "her",
    track: { id: "tere-hawaale", title: "Tere Hawaale", artist: "Arijit Singh, Shilpa Rao", src: CH2("Tere Hawaale Laal Singh Chaddha 320 Kbps.mp3") },
  },
  {
    part: "waiting",
    track: { id: "tere-vaaste", title: "Tere Vaaste", artist: "Varun Jain, Sachin-Jigar", src: CH2("Tere Vaaste Zara Hatke Zara Bachke 320 Kbps.mp3") },
  },
  {
    part: "choosing",
    track: { id: "jo-tum-mere-ho", title: "Jo Tum Mere Ho", artist: "Anuv Jain", src: CH2("Jo Tum Mere Ho Anuv Jain 320 Kbps.mp3") },
  },
];

export const requestedSrc = (slug: string) => `${REQUESTED_DIR}/${slug}.mp3`;

/** Resolve the track a cue should play, given which chosen songs have audio files. */
export function resolveCue(cue: SongCue, available: ReadonlySet<string>): Track {
  if (cue.track) return cue.track;
  const r = cue.requested!;
  if (available.has(r.slug)) return { id: r.slug, title: r.title, artist: r.artist, src: requestedSrc(r.slug) };
  return { ...cue.fallback!, standsInFor: r.title };
}

/** Index of the cue for a part, or -1 when the part keeps the previous song playing. */
export function cueIndexForPart(part: PartId | null): number {
  return SONG_CUES.findIndex((c) => c.part === part);
}

/** The cue that should be heard during a part: its own, or the nearest earlier one. */
export function audibleCueIndex(part: PartId | null): number {
  const start = PARTS.findIndex((p) => p.id === part);
  for (let i = Math.max(0, start); i >= 0; i--) {
    const idx = cueIndexForPart(PARTS[i].id);
    if (idx !== -1) return idx;
  }
  return 0;
}

export function listenElsewhereUrl(song: RequestedSong): string {
  const q = encodeURIComponent(`${song.title} ${song.film} song`);
  return `https://www.youtube.com/results?search_query=${q}`;
}
