import type { MusicStatus } from "../hooks/useMusic";
import styles from "./ui.module.css";

/** The music control in the header: a small gold seal that breathes while a song plays. */
export default function MusicSeal({ status, onOpen }: { status: MusicStatus; onOpen: () => void }) {
  const playing = status === "playing";
  const label =
    status === "off" ? "Open the songbook" : status === "loading" ? "Song loading. Open the songbook" : playing ? "Music playing. Open the songbook" : "Music paused. Open the songbook";
  return (
    <button
      type="button"
      className={`${styles.seal} ${playing ? styles.sealPlaying : ""} ${status === "loading" ? styles.sealLoading : ""}`}
      onClick={onOpen}
      aria-label={label}
      aria-haspopup="dialog"
    >
      <span className={styles.sealRing} aria-hidden="true" />
      <span className={styles.sealBars} aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
    </button>
  );
}
