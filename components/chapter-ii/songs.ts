import type { PartId } from "./content";

/**
 * Music for Chapter II.
 *
 * Each part of the story has a song cue. A cue prefers the song chosen for
 * that moment ("requested"), which plays only when its audio file exists in
 * /public/audio/chapter-ii/<slug>.mp3. Availability is checked on the server
 * at build time (see app/chapter-ii/page.tsx), so a missing file never
 * produces a failed request in the browser. Until a file is added, the cue
 * uses a song already hosted in this repository, and the player always shows
 * the title that is actually playing.
 */

export interface Track {
  id: string;
  title: string;
  artist: string;
  src: string;
}

export interface RequestedSong {
  slug: string;
  title: string;
  artist: string;
  film: string;
}

export interface SongCue {
  part: PartId;
  requested?: RequestedSong;
  fallback: Track;
}

export const REQUESTED_DIR = "/audio/chapter-ii";

export const SONG_CUES: SongCue[] = [
  {
    part: "beginning",
    requested: { slug: "iktara", title: "Iktara", artist: "Kavita Seth, Amit Trivedi", film: "Wake Up Sid" },
    fallback: { id: "pehli-dafa", title: "Pehli Dafa", artist: "Atif Aslam", src: "/audio/01-pehli-dafa.mp3" },
  },
  {
    part: "little-world",
    requested: { slug: "tere-vaaste", title: "Tere Vaaste", artist: "Varun Jain, Sachin-Jigar", film: "Zara Hatke Zara Bachke" },
    fallback: { id: "nazm-nazm", title: "Nazm Nazm", artist: "Arko", src: "/audio/06-nazm-nazm.mp3" },
  },
  {
    part: "same-sky",
    requested: { slug: "ranjha", title: "Ranjha", artist: "B Praak, Jasleen Royal", film: "Shershaah" },
    fallback: { id: "hawayein", title: "Hawayein", artist: "Arijit Singh", src: "/audio/04-hawayein.mp3" },
  },
  {
    part: "adore",
    requested: { slug: "apna-bana-le", title: "Apna Bana Le", artist: "Arijit Singh, Sachin-Jigar", film: "Bhediya" },
    fallback: { id: "tera-chehra", title: "Tera Chehra", artist: "Arijit Singh", src: "/audio/09-tera-chehra.mp3" },
  },
  {
    part: "adventures",
    fallback: { id: "gerua", title: "Gerua", artist: "Arijit Singh, Antara Mitra", src: "/audio/08-gerua.mp3" },
  },
  {
    part: "always",
    requested: { slug: "o-maahi", title: "O Maahi", artist: "Arijit Singh, Pritam", film: "Dunki" },
    fallback: { id: "jeena-jeena", title: "Jeena Jeena", artist: "Atif Aslam", src: "/audio/10-jeena-jeena.mp3" },
  },
];

export const requestedSrc = (slug: string) => `${REQUESTED_DIR}/${slug}.mp3`;

/** Resolve the track a cue should play, given which requested files exist. */
export function resolveCue(cue: SongCue, available: ReadonlySet<string>): Track {
  if (cue.requested && available.has(cue.requested.slug)) {
    const r = cue.requested;
    return { id: r.slug, title: r.title, artist: r.artist, src: requestedSrc(r.slug) };
  }
  return cue.fallback;
}

export function listenElsewhereUrl(song: RequestedSong): string {
  const q = encodeURIComponent(`${song.title} ${song.film} song`);
  return `https://www.youtube.com/results?search_query=${q}`;
}
