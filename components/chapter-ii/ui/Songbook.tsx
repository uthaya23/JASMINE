"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PARTS } from "../content";
import { SONG_CUES, cueIndexForPart, listenElsewhereUrl } from "../songs";
import type { MusicController } from "../hooks/useMusic";
import styles from "./ui.module.css";

interface Props {
  open: boolean;
  onClose: () => void;
  music: MusicController;
  availableSongs: string[];
}

const fmt = (s: number) => {
  if (!Number.isFinite(s) || s <= 0) return "0:00";
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

/** A bottom sheet with real playback controls and the songs of each part. */
export default function Songbook({ open, onClose, music, availableSongs }: Props) {
  const { state } = music;
  const playBtn = useRef<HTMLButtonElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const isPlaying = state.status === "playing" || state.status === "loading";

  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    playBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && sheet.current) {
        const f = sheet.current.querySelectorAll<HTMLElement>("button, a, input");
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.sheetVeil}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            ref={sheet}
            role="dialog"
            aria-modal="true"
            aria-labelledby="c2-songbook-title"
            className={styles.sheet}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 260 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className={styles.sheetHandle} aria-hidden="true" />
            <div className={styles.sheetHead}>
              <h3 id="c2-songbook-title">The Songs of This Chapter</h3>
              <button type="button" className={styles.sheetClose} onClick={onClose} aria-label="Close the songbook">
                &times;
              </button>
            </div>

            <div className={styles.now}>
              <p className={styles.nowLabel}>
                {state.status === "loading" ? "Loading" : isPlaying ? "Now playing" : state.status === "error" ? "Unavailable" : "Ready"}
              </p>
              <p className={styles.nowTitle}>{state.track.title}</p>
              <p className={styles.nowArtist}>{state.track.artist}</p>
              {state.track.standsInFor && (
                <p className={styles.standIn}>Playing until {state.track.standsInFor} is added</p>
              )}

              <div className={styles.scrub}>
                <span>{fmt(state.currentTime)}</span>
                <input
                  type="range"
                  min={0}
                  max={state.duration || 1}
                  step={1}
                  value={Math.min(state.currentTime, state.duration || 1)}
                  onChange={(e) => music.seek(Number(e.target.value))}
                  disabled={!state.duration}
                  aria-label="Song position"
                  aria-valuetext={`${fmt(state.currentTime)} of ${fmt(state.duration)}`}
                  style={{ ["--p" as string]: `${state.duration ? (state.currentTime / state.duration) * 100 : 0}%` }}
                />
                <span>{fmt(state.duration)}</span>
              </div>

              <div className={styles.transport}>
                <button type="button" onClick={music.prev} aria-label="Previous song">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 6v12M18 6l-9 6 9 6z" /></svg>
                </button>
                <button
                  ref={playBtn}
                  type="button"
                  className={styles.playBtn}
                  onClick={music.toggle}
                  aria-label={isPlaying ? "Pause" : "Play"}
                >
                  {state.status === "loading" ? (
                    <span className={styles.spinner} aria-hidden="true" />
                  ) : isPlaying ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" /></svg>
                  ) : (
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5l11 7-11 7z" /></svg>
                  )}
                </button>
                <button type="button" onClick={music.next} aria-label="Next song">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 6v12M6 6l9 6-9 6z" /></svg>
                </button>
              </div>

              <label className={styles.follow}>
                <input
                  type="checkbox"
                  checked={state.followStory}
                  onChange={(e) => music.setFollowStory(e.target.checked)}
                />
                <span aria-hidden="true" className={styles.followTrack} />
                Let the story choose the song for each part
              </label>
            </div>

            <ol className={styles.cueList}>
              {PARTS.map((p) => {
                const i = cueIndexForPart(p.id);
                if (i === -1) {
                  const prev = PARTS[PARTS.indexOf(p) - 1];
                  return (
                    <li key={p.id} className={styles.cueCarry}>
                      <div className={styles.cueBtn}>
                        <span className={styles.cueNum}>{p.numeral}</span>
                        <span className={styles.cueText}>
                          <span className={styles.cuePart}>{p.title}</span>
                          <span className={styles.cueNote}>No song of its own. The song from Part {prev.numeral} carries on.</span>
                        </span>
                      </div>
                    </li>
                  );
                }
                const cue = SONG_CUES[i];
                const t = state.playlist[i];
                const active = music.index === i;
                const req = cue.requested;
                // Only Part I has a chosen song that may not be added yet.
                const missing = req && !availableSongs.includes(req.slug) ? req : null;
                const shown = req ?? t;
                return (
                  <li key={p.id} className={active ? styles.cueActive : undefined}>
                    <button type="button" className={styles.cueBtn} onClick={() => music.select(i)} aria-current={active ? "true" : undefined}>
                      <span className={styles.cueNum}>{p.numeral}</span>
                      <span className={styles.cueText}>
                        <span className={styles.cuePart}>{p.title}</span>
                        <span className={styles.cueSong}>
                          {shown.title} <em>&middot; {shown.artist}</em>
                        </span>
                        {missing && (
                          <span className={styles.cueNote}>
                            Not added yet. Plays {t.title} ({t.artist}) instead.
                          </span>
                        )}
                      </span>
                      {active && isPlaying && (
                        <span className={styles.cueEq} aria-hidden="true">
                          <i />
                          <i />
                          <i />
                        </span>
                      )}
                    </button>
                    {missing && (
                      <a className={styles.cueElsewhere} href={listenElsewhereUrl(missing)} target="_blank" rel="noopener noreferrer">
                        Listen to {missing.title} on YouTube &#8599;
                      </a>
                    )}
                  </li>
                );
              })}
            </ol>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
