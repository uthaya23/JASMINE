"use client";
/* eslint-disable @next/next/no-img-element -- art is pre-optimised WebP in /public/images/chapter-ii, and next.config sets images.unoptimized */

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MOMENTS, PARTS, type Moment } from "../content";
import PartHeading from "../ui/PartHeading";
import type { SceneProps } from "./types";
import styles from "./moments.module.css";

const PART = PARTS[4];
const W = 400;
const H = 560;
const all = MOMENTS.moments;
// Where the carpet waits before she chooses a moment.
const START = { x: 54, y: 528 };

// The dotted path through the moments still ahead of us.
const ROUTE = all
  .map((p, i) => (i === 0 ? `M${p.x},${p.y}` : `S${(p.x + all[i - 1].x) / 2 + (i % 2 ? 40 : -40)},${(p.y + all[i - 1].y) / 2} ${p.x},${p.y}`))
  .join(" ");

function Icon({ icon }: { icon: Moment["icon"] }) {
  switch (icon) {
    case "together":
      return <path d="M-4,0 m-6,0 a6,6 0 1,0 12,0 a6,6 0 1,0 -12,0 M4,0 m-6,0 a6,6 0 1,0 12,0 a6,6 0 1,0 -12,0" />;
    case "journey":
      return <path d="M-9,9 C-4,2 4,2 -1,-4 C-4,-8 4,-10 8,-10 M-4,9 C0,3 8,3 3,-4" />;
    case "places":
      return <path d="M-11,8 L-4,-3 L0,2 L5,-7 L11,8 Z M5,-7 L5,-11 L9,-10 L5,-9" />;
    case "ordinary":
      return <path d="M-7,-1 L7,-1 L6,7 C5,10 -5,10 -6,7 Z M7,1 C11,1 11,5 7,5 M-3,-4 C-4,-6 -2,-7 -3,-9 M2,-4 C1,-6 3,-7 2,-9" />;
    case "worlds":
      return <path d="M-11,8 L-11,-2 C-11,-7 -3,-7 -3,-2 L-3,8 M3,8 L3,-2 C3,-7 11,-7 11,-2 L11,8" />;
    default:
      return <path d="M0,-9 C2,-3 3,-2 9,0 C3,2 2,3 0,9 C-2,3 -3,2 -9,0 C-3,-2 -2,-3 0,-9 Z" />;
  }
}

function MapArt({ visited }: { visited: string[] }) {
  return (
    <svg className={styles.art} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <rect x="8" y="8" width={W - 16} height={H - 16} rx="4" className={styles.frame} />
      <rect x="16" y="16" width={W - 32} height={H - 32} rx="2" className={styles.frameInner} />
      {[[16, 16], [W - 16, 16], [16, H - 16], [W - 16, H - 16]].map(([x, y], i) => (
        <path key={i} d={`M${x - 6},${y} L${x},${y - 6} L${x + 6},${y} L${x},${y + 6} Z`} className={styles.corner} />
      ))}
      <path className={styles.ink} d="M24,520 C60,502 90,508 120,520 C150,532 170,514 200,508 M150,528 C180,516 210,520 240,532" />
      <path className={styles.inkFaint} d="M240,322 C260,318 270,326 290,322 C310,318 320,326 340,322 C356,319 370,324 384,322 M260,342 C280,338 290,346 310,342 C330,338 340,346 360,342" />
      <path className={styles.ink} d="M170,232 L196,196 L214,218 L232,188 L262,232 M191,203 L196,196 L202,204 M227,195 L232,188 L238,196" />
      <path className={styles.ink} d="M340,480 C342,466 344,458 342,446 M342,446 C334,442 328,446 324,452 M342,446 C350,440 358,442 362,448 M342,446 C340,438 344,432 350,430" />
      <g transform="translate(350,520)" className={styles.compass}>
        <circle r="14" />
        <path d="M0,-20 L4,0 L0,20 L-4,0 Z M-20,0 L0,4 L20,0 L0,-4 Z" />
      </g>

      {/* Every moment is still ahead of us, so the whole route stays dotted. */}
      <path d={`M${START.x},${START.y} Q${START.x + 60},${START.y - 10} ${all[0].x},${all[0].y} ${ROUTE.replace(/^M[^ ]+ /, "")}`} className={styles.route} />

      {all.map((p) => (
        // Icons sit above their marker, or below it when the marker is near the top edge.
        <g key={p.id} transform={`translate(${p.x},${p.y < 70 ? p.y + 26 : p.y - 26})`} className={visited.includes(p.id) ? styles.iconOn : styles.icon}>
          <Icon icon={p.icon} />
        </g>
      ))}
    </svg>
  );
}

export default function MomentsWaiting({ completed, onComplete, reducedMotion }: SceneProps) {
  const [visited, setVisited] = useState<string[]>(completed ? all.map((p) => p.id) : []);
  const [current, setCurrent] = useState<Moment | null>(null);
  const done = visited.length === all.length;

  useEffect(() => {
    if (done && !completed) {
      const t = window.setTimeout(onComplete, reducedMotion ? 0 : 1600);
      return () => window.clearTimeout(t);
    }
  }, [done, completed, onComplete, reducedMotion]);

  const choose = (p: Moment) => {
    setCurrent(p);
    setVisited((v) => (v.includes(p.id) ? v : [...v, p.id]));
  };

  const at = current ?? START;
  const hint = completed && !current ? MOMENTS.complete : MOMENTS.instruction;

  return (
    <div className={styles.scene}>
      <div className={styles.plate} aria-hidden="true">
        <picture>
          <source media="(max-width: 820px)" srcSet="/images/chapter-ii/unwritten-dawn-sm.webp" />
          <img src="/images/chapter-ii/unwritten-dawn.webp" alt="" decoding="async" />
        </picture>
      </div>

      <PartHeading part={PART} intro={MOMENTS.intro} compact={visited.length > 0} className={styles.heading} />

      <div className={styles.mapArea}>
        <div className={styles.map} role="group" aria-label={MOMENTS.mapTitle}>
          <p className={styles.mapTitle}>{MOMENTS.mapTitle}</p>
          <MapArt visited={visited} />
          {all.map((p) => {
            const on = visited.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                className={`${styles.place} ${on ? styles.placeOn : ""} ${current?.id === p.id ? styles.placeHere : ""}`}
                style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}
                onClick={() => choose(p)}
                aria-label={`${p.name}, a hope: ${MOMENTS.hopeTag.toLowerCase()}${on ? ", read" : ""}`}
                aria-pressed={current?.id === p.id}
              >
                <span />
              </button>
            );
          })}
          <motion.img
            src="/images/chapter-ii/carpet-couple-sm.webp"
            alt=""
            aria-hidden="true"
            className={styles.carpet}
            initial={false}
            animate={{ left: `${(at.x / W) * 100}%`, top: `${(at.y / H) * 100}%` }}
            transition={{ duration: reducedMotion ? 0 : 1.4, ease: [0.45, 0.05, 0.35, 1] }}
          />
        </div>
      </div>

      <div className={styles.dream} aria-live="polite">
        <div className={styles.stack}>
          <AnimatePresence initial={false}>
            {current ? (
              <motion.div
                key={current.id}
                className={styles.hope}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.25 } }}
                transition={{ duration: 0.6, delay: reducedMotion ? 0 : 0.4 }}
              >
                <>
                    <p className={styles.tagHope}>{MOMENTS.hopeTag}</p>
                    <p className={styles.name}>{current.name}</p>
                    <p className={styles.text}>{current.text}</p>
                    {done && <p className={styles.complete}>{MOMENTS.complete}</p>}
                  </>

              </motion.div>
            ) : (
              <motion.p
                key="hint"
                className={styles.hint}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 1 } }}
                exit={{ opacity: 0, transition: { duration: 0.25 } }}
              >
                {hint}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

