"use client";
/* eslint-disable @next/next/no-img-element -- art is pre-optimised WebP in /public/images/chapter-ii, and next.config sets images.unoptimized */

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { OPENING, PARTS } from "../content";
import ArchWindow from "../stage/ArchWindow";
import Moon from "../stage/Moon";
import Skyline from "../stage/Skyline";
import Lanterns from "../stage/Lanterns";
import styles from "./opening.module.css";

interface Props {
  reducedMotion: boolean;
  moonPhase: number;
  resumePart: number | null;
  onBegin: (opts: { withMusic: boolean; resumeAt?: number }) => void;
}

const BEAT_MS = 4200;
const FIRST_BEAT_DELAY = 1400;

/**
 * Not a first meeting: the continuation of a love story that already exists.
 * Three short beats over the night sky (tap to move on), then the window opens
 * on the two of them together, with the chapter title and his dedication.
 */
export default function Opening({ reducedMotion, moonPhase, resumePart, onBegin }: Props) {
  const total = OPENING.beats.length;
  // -1 = sky only, 0..total-1 = beats, total = title and invitation.
  // Starts identically to the server render; reduced motion jumps ahead in the effect.
  const [beat, setBeat] = useState(-1);
  const [withMusic, setWithMusic] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const ready = beat >= total;

  useEffect(() => {
    if (reducedMotion) {
      setBeat(total);
      return;
    }
    if (ready) return;
    const t = window.setTimeout(() => setBeat((b) => Math.min(b + 1, total)), beat < 0 ? FIRST_BEAT_DELAY : BEAT_MS);
    return () => window.clearTimeout(t);
  }, [beat, ready, reducedMotion, total]);

  const advance = () => {
    if (!ready) setBeat((b) => Math.min(Math.max(b, 0) + 1, total));
  };

  const begin = (resumeAt?: number) => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => onBegin({ withMusic, resumeAt }), reducedMotion ? 0 : 450);
  };

  return (
    <motion.section
      className={styles.opening}
      aria-labelledby="c2-opening-title"
      onClick={advance}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
    >
      <motion.div
        className={styles.moon}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 3.2, delay: reducedMotion ? 0 : 0.4, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <Moon phase={moonPhase + 0.1} />
      </motion.div>

      <Lanterns count={5} seed={2} className={styles.lanterns} />

      <motion.div
        className={styles.skyline}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2.6, delay: reducedMotion ? 0 : 0.6, ease: "easeOut" }}
      >
        <Skyline className={styles.skylineSvg} />
      </motion.div>

      {/* The three beats of the story so far */}
      <div className={styles.lines} aria-live="polite">
        <AnimatePresence mode="wait">
          {!ready && beat >= 0 && (
            <motion.div
              key={beat}
              className={styles.beat}
              initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(4px)", transition: { duration: 0.6 } }}
              transition={{ duration: 1.2, ease: "easeOut" }}
            >
              {OPENING.beats[beat].map((line, i) => (
                <motion.p
                  key={line}
                  className={i === OPENING.beats[beat].length - 1 ? styles.lineLast : styles.line}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1.2, delay: i * 0.9 }}
                >
                  {line}
                </motion.p>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!ready && beat >= 0 && (
        <motion.p
          className={styles.tapHint}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 1 }}
          aria-hidden="true"
        >
          {OPENING.tapHint}
        </motion.p>
      )}

      <div className={styles.compose} data-visible={ready}>
        <motion.div
          className={styles.windowWrap}
          initial={false}
          animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.97 }}
          transition={{ duration: reducedMotion ? 0 : 1.6, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <ArchWindow className={styles.window} label={OPENING.windowAlt}>
            <img src="/images/chapter-ii/shoulder.webp" alt={OPENING.windowAlt} width={734} height={446} fetchPriority="high" decoding="async" />
          </ArchWindow>
        </motion.div>

        <div className={styles.text}>
          <motion.p
            className={styles.chapter}
            initial={false}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: reducedMotion ? 0 : 1.4, delay: reducedMotion ? 0 : 0.5 }}
          >
            {OPENING.chapter}
          </motion.p>
          <motion.h1
            id="c2-opening-title"
            className={styles.title}
            initial={false}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: reducedMotion ? 0 : 1.4, delay: reducedMotion ? 0 : 0.7 }}
          >
            {OPENING.title}
          </motion.h1>

          <AnimatePresence>
            {ready && (
              <motion.div
                key="invite"
                className={styles.invite}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: reducedMotion ? 0 : 1.1 }}
                onClick={(e) => e.stopPropagation()}
              >
                <p className={styles.dedication}>
                  <span>{OPENING.dedicationTo}</span>
                  <span>{OPENING.dedicationFrom}</span>
                </p>
                <button type="button" className={`${styles.begin} ${leaving ? styles.beginLeaving : ""}`} onClick={() => begin()}>
                  {OPENING.begin}
                </button>
                <label className={styles.musicToggle}>
                  <input type="checkbox" checked={withMusic} onChange={(e) => setWithMusic(e.target.checked)} />
                  <span className={styles.musicBox} aria-hidden="true" />
                  {OPENING.musicLabel}
                </label>
                {resumePart && resumePart > 1 && resumePart <= PARTS.length && (
                  <button type="button" className={styles.resume} onClick={() => begin(resumePart)}>
                    {OPENING.resume} {PARTS[resumePart - 1].numeral}
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
