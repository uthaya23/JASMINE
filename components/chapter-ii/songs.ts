import { PARTS, type PartId } from "./content";

/**
 * Music for Chapter II: five chosen songs for six parts.
 *
 * Five parts each have one of the chosen songs. Part V ("The Moments Still
 * Waiting for Us") has none of its own: the song from Part IV simply carries
 * on, so no other track is ever presented as one of the five.
 *
 * A chosen song plays only when its MP3 exists at
 * /public/audio/chapter-ii/<slug>.mp3 (checked at build time in
 * app/chapter-ii/page.tsx). Until then, that part plays a song already hosted
 * in this repository. The player shows the title that is actually playing and
 * says which chosen song it is standing in for.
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
  requested: RequestedSong;
  fallback: Track;
}

export const REQUESTED_DIR = "/audio/chapter-ii";

export const SONG_CUES: SongCue[] = [
  {
    part: "first-day",
    requested: { slug: "iktara", title: "Iktara", artist: "Kavita Seth, Amit Trivedi", film: "Wake Up Sid" },
    fallback: { id: "pehli-dafa", title: "Pehli Dafa", artist: "Atif Aslam", src: "/audio/01-pehli-dafa.mp3" },
  },
  {
    part: "our-language",
    requested: { slug: "tere-vaaste", title: "Tere Vaaste", artist: "Varun Jain, Sachin-Jigar", film: "Zara Hatke Zara Bachke" },
    fallback: { id: "nazm-nazm", title: "Nazm Nazm", artist: "Arko", src: "/audio/06-nazm-nazm.mp3" },
  },
  {
    part: "two-worlds",
    requested: { slug: "ranjha", title: "Ranjha", artist: "B Praak, Jasleen Royal", film: "Shershaah" },
    fallback: { id: "hawayein", title: "Hawayein", artist: "Arijit Singh", src: "/audio/04-hawayein.mp3" },
  },
  {
    part: "her",
    requested: { slug: "apna-bana-le", title: "Apna Bana Le", artist: "Arijit Singh, Sachin-Jigar", film: "Bhediya" },
    fallback: { id: "tera-chehra", title: "Tera Chehra", artist: "Arijit Singh", src: "/audio/09-tera-chehra.mp3" },
  },
  {
    part: "choosing",
    requested: { slug: "o-maahi", title: "O Maahi", artist: "Arijit Singh, Pritam", film: "Dunki" },
    fallback: { id: "jeena-jeena", title: "Jeena Jeena", artist: "Atif Aslam", src: "/audio/10-jeena-jeena.mp3" },
  },
];

export const requestedSrc = (slug: string) => `${REQUESTED_DIR}/${slug}.mp3`;

/** Resolve the track a cue should play, given which chosen songs have audio files. */
export function resolveCue(cue: SongCue, available: ReadonlySet<string>): Track {
  const r = cue.requested;
  if (available.has(r.slug)) return { id: r.slug, title: r.title, artist: r.artist, src: requestedSrc(r.slug) };
  return { ...cue.fallback, standsInFor: r.title };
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
