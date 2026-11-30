import fs from "node:fs";
import path from "node:path";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import ChapterII from "@/components/chapter-ii/ChapterII";
import { REQUESTED_DIR, SONG_CUES } from "@/components/chapter-ii/songs";

// Fonts are committed to the repo (Latin subset, variable weights) so the build never needs the network.
const display = localFont({
  src: "./fonts/cinzel-latin-var.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--c2-font-display",
  display: "swap",
});
const serif = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-var.woff2", weight: "400 600", style: "normal" },
    { path: "./fonts/cormorant-garamond-italic-latin-var.woff2", weight: "400 600", style: "italic" },
  ],
  variable: "--c2-font-serif",
  display: "swap",
});
const script = localFont({
  src: "./fonts/pinyon-script-latin.woff2",
  weight: "400",
  style: "normal",
  variable: "--c2-font-script",
  display: "swap",
});

// Tiny subsets containing only the glyphs Chapter II uses: தமிழ், சென்னை, हिन्दी, ଓଡ଼ିଆ.
const tamil = localFont({ src: "./fonts/noto-serif-tamil-subset.woff2", weight: "500", variable: "--c2-font-tamil", display: "swap" });
const devanagari = localFont({ src: "./fonts/noto-serif-devanagari-subset.woff2", weight: "500", variable: "--c2-font-devanagari", display: "swap" });
const oriya = localFont({ src: "./fonts/noto-serif-oriya-subset.woff2", weight: "500", variable: "--c2-font-oriya", display: "swap" });

export const metadata: Metadata = {
  title: "Chapter II — The World We Are Creating",
  description: "And our story goes on: a chapter written by Aladdin for his Jasmine.",
};

export const viewport: Viewport = {
  themeColor: "#050719",
};

/**
 * Which of the chosen songs have audio files in /public/audio/chapter-ii.
 * Runs on the server (at build time for this static page), so the browser
 * never requests a file that doesn't exist.
 */
function availableSongs(): string[] {
  const dir = path.join(process.cwd(), "public", REQUESTED_DIR);
  return SONG_CUES.flatMap((c) => (c.requested ? [c.requested.slug] : [])).filter((slug) => {
    try {
      return fs.statSync(path.join(dir, `${slug}.mp3`)).size > 0;
    } catch {
      return false;
    }
  });
}

export default function ChapterIIRoute() {
  return (
    <div className={[display, serif, script, tamil, devanagari, oriya].map((f) => f.variable).join(" ")}>
      <ChapterII availableSongs={availableSongs()} />
    </div>
  );
}
