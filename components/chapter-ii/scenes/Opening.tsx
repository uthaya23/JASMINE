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

type Phase = "lines" | "title" | "ready";

interface Props {
  reducedMotion: boolean;
  moonPhase: number;
  resumePart: number | null;
  onBegin: (opts: { withMusic: boolean; resumeAt?: number }) => void;
}

const LINE_START = 1.3;
const LINE_GAP = 1.25;
const TITLE_AT = 6200;
const READY_AT = 7600;

/**
 * Night falls, stars ignite, a crescent moon rises over a distant palace.
 * Three lines of once-upon-a-time, then the story opens like a window.
 * Tapping anywhere skips straight to the invitation.
 */
export default function Opening({ reducedMotion, moonPhase, resumePart, onBegin }: Props) {
  // Always start identically to the server render; reduced motion skips ahead in the effect below.
  const [phase, setPhase] = useState<Phase>("lines");
  const [withMusic, setWithMusic] = useState(true);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setPhase("ready");
      return;
    }
    const t1 = window.setTimeout(() => setPhase((p) => (p === "lines" ? "title" : p)), TITLE_AT);
    const t2 = window.setTimeout(() => setPhase("ready"), READY_AT);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [reducedMotion]);

  const skip = () => {
    if (phase !== "ready") setPhase("ready");
  };

  const begin = (resumeAt?: number) => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => onBegin({ withMusic, resumeAt }), reducedMotion ? 0 : 450);
  };

  const showWindow = phase !== "lines";

  return (
    <motion.section
      className={styles.opening}
      aria-labelledby="c2-opening-title"
      onClick={skip}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
    >
      <motion.div
        className={styles.moon}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 3.2, delay: reducedMotion ? 0 : 0.6, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <Moon phase={moonPhase + 0.1} title="A crescent moon" />
      </motion.div>

      <Lanterns count={7} seed={2} className={styles.lanterns} />

      <motion.div
        className={styles.skyline}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2.6, delay: reducedMotion ? 0 : 0.9, ease: "easeOut" }}
      >
        <Skyline className={styles.skylineSvg} />
      </motion.div>

      <AnimatePresence>
        {phase === "lines" && (
          <motion.div
            key="lines"
            className={styles.lines}
            exit={{ opacity: 0, y: -12, filter: "blur(4px)", transition: { duration: 0.9 } }}
            aria-live="polite"
          >
            {OPENING.lines.map((line, i) => (
              <motion.p
                key={line}
                className={i === 2 ? styles.lineLast : styles.line}
                initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: 1.6, delay: LINE_START + i * LINE_GAP, ease: "easeOut" }}
              >
                {line}
              </motion.p>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <div className={styles.compose} data-visible={showWindow}>
        <motion.div
          className={styles.windowWrap}
          initial={false}
          animate={showWindow ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 30, scale: 0.97 }}
          transition={{ duration: reducedMotion ? 0 : 1.8, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <ArchWindow className={styles.window} label="Aladdin on his magic carpet beneath Jasmine's balcony">
            <img
              src="/images/chapter-ii/opening-balcony.webp"
              alt="Aladdin on his magic carpet beneath Jasmine's balcony, under a full moon"
              width={736}
              height={1104}
              fetchPriority="high"
              decoding="async"
            />
          </ArchWindow>
        </motion.div>

        <div className={styles.text}>
          <motion.p
            className={styles.chapter}
            initial={false}
            animate={showWindow ? { opacity: 1, letterSpacing: "0.5em" } : { opacity: 0, letterSpacing: "0.9em" }}
            transition={{ duration: reducedMotion ? 0 : 1.6, delay: reducedMotion ? 0 : 0.5 }}
          >
            {OPENING.chapter}
          </motion.p>
          <motion.h1
            id="c2-opening-title"
            className={styles.title}
            initial={false}
            animate={showWindow ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: reducedMotion ? 0 : 1.4, delay: reducedMotion ? 0 : 0.8 }}
          >
            {OPENING.title}
          </motion.h1>

          <AnimatePresence>
            {phase === "ready" && (
              <motion.div
                key="invite"
                className={styles.invite}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                onClick={(e) => e.stopPropagation()}
              >
                <p className={styles.question}>{OPENING.question}</p>
                <button
                  type="button"
                  className={`${styles.yes} ${leaving ? styles.yesLeaving : ""}`}
                  onClick={() => begin()}
                >
                  <span className={styles.yesGlow} aria-hidden="true" />
                  {OPENING.answer}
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
                <p className={styles.dedication}>{OPENING.dedication}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.section>
  );
}
