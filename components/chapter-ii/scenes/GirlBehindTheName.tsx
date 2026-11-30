"use client";
/* eslint-disable @next/next/no-img-element -- art is pre-optimised WebP, and next.config sets images.unoptimized */

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PARTS, THE_GIRL } from "../content";
import PartHeading from "../ui/PartHeading";
import { useElementSize } from "../stage/geometry";
import type { SceneProps } from "./types";
import styles from "./girl.module.css";

const PART = PARTS[3];

/** Seven stars that, once all are found, trace the letter J. */
const STARS: [number, number][] = [
  [26, 14],
  [50, 7],
  [74, 14],
  [57, 38],
  [56, 64],
  [41, 88],
  [24, 74],
];
const EDGES: [number, number][] = [
  [0, 1],
  [1, 2],
  [1, 3],
  [3, 4],
  [4, 5],
  [5, 6],
];

/**
 * Built around her own words: "I'm just a normal girl."
 * Seven small truths in the stars, then the sky makes room for what he wants her to know.
 */
export default function GirlBehindTheName({ completed, onComplete, reducedMotion }: SceneProps) {
  const [found, setFound] = useState<number[]>(completed ? STARS.map((_, i) => i) : []);
  const [active, setActive] = useState<number | null>(null);
  const [passage, setPassage] = useState(completed);
  const all = found.length === STARS.length;
  const fieldRef = useRef<HTMLDivElement>(null);
  const { w, h } = useElementSize(fieldRef);

  useEffect(() => {
    if (!all || passage) return;
    const t = window.setTimeout(() => setPassage(true), reducedMotion ? 600 : 3200);
    return () => window.clearTimeout(t);
  }, [all, passage, reducedMotion]);

  useEffect(() => {
    if (passage && !completed) {
      const t = window.setTimeout(onComplete, reducedMotion ? 0 : 4500);
      return () => window.clearTimeout(t);
    }
  }, [passage, completed, onComplete, reducedMotion]);

  const touch = (i: number) => {
    setActive(i);
    setFound((f) => (f.includes(i) ? f : [...f, i]));
  };

  return (
    <div className={styles.scene}>
      <img className={styles.jasmine} src="/Characters/jasmine.webp" alt={THE_GIRL.jasmineAlt} width={510} height={900} decoding="async" />

      <PartHeading part={PART} className={styles.heading} />

      <AnimatePresence initial={false}>
        {!passage && (
          <motion.figure
            className={styles.quote}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, height: 0, marginTop: 0, transition: { duration: 0.8 } }}
            transition={{ duration: 1.2, delay: reducedMotion ? 0 : 0.6 }}
          >
            <blockquote>
              <p>&ldquo;{THE_GIRL.quote}&rdquo;</p>
            </blockquote>
            <AnimatePresence initial={false}>
              {found.length === 0 && (
                <motion.figcaption
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, transition: { delay: reducedMotion ? 0 : 1.6, duration: 1 } }}
                  exit={{ opacity: 0, height: 0, transition: { duration: 0.6 } }}
                >
                  {THE_GIRL.intro}
                </motion.figcaption>
              )}
            </AnimatePresence>
          </motion.figure>
        )}
      </AnimatePresence>

      <div className={styles.body}>
        <AnimatePresence mode="wait">
          {!passage ? (
            <motion.div key="stars" className={styles.starsBlock} exit={{ opacity: 0, transition: { duration: 0.9 } }}>
              <div ref={fieldRef} className={styles.field}>
                <svg className={styles.lines} viewBox={`0 0 ${w || 1} ${h || 1}`} aria-hidden="true">
                  {EDGES.map(([a, b]) => {
                    const on = found.includes(a) && found.includes(b);
                    return (
                      <motion.path
                        key={`${a}-${b}`}
                        d={`M${(STARS[a][0] * w) / 100},${(STARS[a][1] * h) / 100} L${(STARS[b][0] * w) / 100},${(STARS[b][1] * h) / 100}`}
                        className={all ? styles.lineAll : styles.line}
                        initial={false}
                        animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
                        transition={{ duration: 1.1, ease: "easeInOut" }}
                      />
                    );
                  })}
                </svg>
                {STARS.map(([x, y], i) => {
                  const isFound = found.includes(i);
                  return (
                    <button
                      key={i}
                      type="button"
                      className={`${styles.star} ${isFound ? styles.found : ""} ${active === i ? styles.active : ""}`}
                      style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * -0.7}s` }}
                      onClick={() => touch(i)}
                      aria-label={isFound ? `Star ${i + 1}: ${THE_GIRL.reasons[i]}` : `Star ${i + 1} of 7`}
                      aria-pressed={active === i}
                    >
                      <span />
                    </button>
                  );
                })}
              </div>

              <div className={styles.reason} aria-live="polite">
                <div className={styles.stack}>
                  <AnimatePresence initial={false}>
                    {active !== null ? (
                      <motion.div
                        key={active}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, transition: { duration: 0.25 } }}
                        transition={{ duration: 0.7 }}
                      >
                        <span className={styles.count}>
                          {found.length} of {STARS.length}
                        </span>
                        <p className={styles.text}>{THE_GIRL.reasons[active]}</p>
                      </motion.div>
                    ) : (
                      <motion.p
                        key="hint"
                        className={styles.hint}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, transition: { delay: reducedMotion ? 0 : 2.6 } }}
                        exit={{ opacity: 0, transition: { duration: 0.25 } }}
                      >
                        {THE_GIRL.instruction}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div key="passage" className={styles.passage} aria-live="polite" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
              {THE_GIRL.passage.map((line, i) => (
                <motion.p
                  key={line}
                  className={line === "Just you." ? styles.passageKey : undefined}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: reducedMotion ? 0 : 0.3 + i * 0.6 }}
                >
                  {line}
                </motion.p>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
