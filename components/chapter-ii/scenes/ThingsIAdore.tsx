"use client";
/* eslint-disable @next/next/no-img-element -- art is pre-optimised WebP in /public/images/chapter-ii, and next.config sets images.unoptimized */

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ADORE, PARTS } from "../content";
import PartHeading from "../ui/PartHeading";
import { useElementSize } from "../stage/geometry";
import type { SceneProps } from "./types";
import styles from "./adore.module.css";

const PART = PARTS[3];

/** Seven stars that, once all are found, trace the letter J. */
const STARS: [number, number][] = [
  [26, 16],
  [50, 9],
  [74, 16],
  [57, 40],
  [56, 66],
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

export default function ThingsIAdore({ completed, onComplete, reducedMotion }: SceneProps) {
  const [found, setFound] = useState<number[]>(completed ? STARS.map((_, i) => i) : []);
  const [active, setActive] = useState<number | null>(null);
  const all = found.length === STARS.length;
  const fieldRef = useRef<HTMLDivElement>(null);
  const { w, h } = useElementSize(fieldRef);

  useEffect(() => {
    if (all && !completed) {
      const t = window.setTimeout(onComplete, reducedMotion ? 0 : 1600);
      return () => window.clearTimeout(t);
    }
  }, [all, completed, onComplete, reducedMotion]);

  const touch = (i: number) => {
    setActive(i);
    setFound((f) => (f.includes(i) ? f : [...f, i]));
  };

  const showComplete = all && active === null;
  const text = active !== null ? ADORE.reasons[active] : null;

  return (
    <div className={styles.scene}>
      <img className={styles.couple} src="/images/chapter-ii/shoulder.webp" alt={ADORE.coupleAlt} width={734} height={446} decoding="async" />
      <div className={styles.coupleShade} aria-hidden="true" />

      <PartHeading part={PART} intro={ADORE.intro} compact={found.length > 0} className={styles.heading} />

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
              aria-label={isFound ? `Reason ${i + 1}: ${ADORE.reasons[i]}` : `A bright star, reason ${i + 1}`}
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
          {showComplete ? (
            <motion.p key="done" className={styles.complete} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {ADORE.complete}
            </motion.p>
          ) : text ? (
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.7 }}
            >
              <span className={styles.count}>
                {all ? "Seven of seven" : `${found.length} of ${STARS.length}`}
              </span>
              <p className={styles.text}>{text}</p>
            </motion.div>
          ) : (
            <motion.p key="hint" className={styles.hint} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 1 } }} exit={{ opacity: 0, transition: { duration: 0.25 } }}>
              {ADORE.instruction}
            </motion.p>
          )}
        </AnimatePresence>
        </div>
        {all && active !== null && (
          <motion.p className={styles.after} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4, duration: 1 }}>
            {ADORE.complete}
          </motion.p>
        )}
      </div>
    </div>
  );
}
