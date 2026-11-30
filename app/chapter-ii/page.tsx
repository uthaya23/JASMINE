import fs from "node:fs";
import path from "node:path";
import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Pinyon_Script } from "next/font/google";
import ChapterII from "@/components/chapter-ii/ChapterII";
import { REQUESTED_DIR, SONG_CUES } from "@/components/chapter-ii/songs";

const display = Cinzel({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--c2-font-display", display: "swap" });
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--c2-font-serif",
  display: "swap",
});
const script = Pinyon_Script({ subsets: ["latin"], weight: "400", variable: "--c2-font-script", display: "swap" });

export const metadata: Metadata = {
  title: "Chapter II — The World We Are Creating",
  description: "The story of Aladdin and Jasmine continues: an interactive chapter written for Jasmine.",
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
    <div className={`${display.variable} ${serif.variable} ${script.variable}`}>
      <ChapterII availableSongs={availableSongs()} />
    </div>
  );
}
