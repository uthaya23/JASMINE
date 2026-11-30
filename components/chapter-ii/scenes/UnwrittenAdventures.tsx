"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ADVENTURES, PARTS, type Adventure } from "../content";
import PartHeading from "../ui/PartHeading";
import type { SceneProps } from "./types";
import styles from "./adventures.module.css";

const PART = PARTS[4];
const W = 400;
const H = 560;
const places = ADVENTURES.places;
const ROUTE = places.map((p, i) => `${i === 0 ? "M" : "S"}${i === 0 ? "" : `${(p.x + places[i - 1].x) / 2 + (i % 2 ? 40 : -40)},${(p.y + places[i - 1].y) / 2} `}${p.x},${p.y}`).join(" ");
const START = { x: 40, y: 520 };

function PlaceIcon({ icon }: { icon: Adventure["icon"] }) {
  switch (icon) {
    case "door":
      return <path d="M-7,8 L-7,-4 C-7,-10 7,-10 7,-4 L7,8 Z M2,2 L3,2" />;
    case "rain":
      return <path d="M-9,-1 C-11,-7 -3,-10 0,-6 C3,-11 11,-8 9,-2 C12,-1 11,3 8,3 L-8,3 C-11,3 -12,-1 -9,-1 Z M-5,6 L-6,10 M0,6 L-1,10 M5,6 L4,10" />;
    case "road":
      return <path d="M-9,9 C-4,2 4,2 -1,-4 C-4,-8 4,-10 8,-10 M-4,9 C0,3 8,3 3,-4" />;
    case "sunrise":
      return <path d="M-10,4 L10,4 M-6,4 A6,6 0 0 1 6,4 M0,-6 L0,-9 M-7,-3 L-9,-5 M7,-3 L9,-5 M-8,8 C-4,6 4,10 8,8" />;
    case "kitchen":
      return <path d="M-8,8 L-8,-1 L0,-8 L8,-1 L8,8 Z M-3,8 L-3,3 L3,3 L3,8 M5,-5 L5,-10 C7,-12 4,-13 6,-15" />;
    case "sunday":
      return <path d="M-7,-2 L7,-2 L6,6 C5,9 -5,9 -6,6 Z M7,0 C11,0 11,4 7,4 M-3,-5 C-4,-7 -2,-8 -3,-10 M2,-5 C1,-7 3,-8 2,-10" />;
    default:
      return <path d="M-8,4 C-6,-4 2,-6 4,0 C5,4 -1,5 0,1 M4,0 C6,-6 12,-4 10,2 M-12,8 C-8,6 -4,10 0,8 C4,6 8,10 12,8" />;
  }
}

/** The map itself: line art in gold, drawn as if by hand on the night. */
function MapArt({ visited }: { visited: string[] }) {
  return (
    <svg className={styles.art} viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
      <rect x="8" y="8" width={W - 16} height={H - 16} rx="4" className={styles.frame} />
      <rect x="16" y="16" width={W - 32} height={H - 32} rx="2" className={styles.frameInner} />
      {[[16, 16], [W - 16, 16], [16, H - 16], [W - 16, H - 16]].map(([x, y], i) => (
        <path key={i} d={`M${x - 6},${y} L${x},${y - 6} L${x + 6},${y} L${x},${y + 6} Z`} className={styles.corner} />
      ))}

      {/* Dunes */}
      <path className={styles.ink} d="M24,512 C60,494 90,500 120,512 C150,524 170,506 200,500 M40,540 C80,524 120,530 150,540 M150,520 C180,508 210,512 240,524" />
      {/* Sea with waves */}
      <path className={styles.inkFaint} d="M240,300 C260,296 270,304 290,300 C310,296 320,304 340,300 C356,297 370,302 384,300 M250,320 C270,316 280,324 300,320 C320,316 330,324 350,320 M270,340 C290,336 300,344 320,340 C340,336 350,344 370,340" />
      {/* Mountains */}
      <path className={styles.ink} d="M160,250 L186,214 L204,236 L222,206 L252,250 M181,221 L186,214 L192,222 M217,213 L222,206 L228,214" />
      {/* Palms */}
      <path className={styles.ink} d="M48,430 C50,414 52,404 50,392 M50,392 C42,388 36,392 32,398 M50,392 C58,386 66,388 70,394 M50,392 C48,384 52,378 58,376 M50,392 C46,384 40,382 36,384" />
      <path className={styles.ink} d="M340,470 C342,456 344,448 342,436 M342,436 C334,432 328,436 324,442 M342,436 C350,430 358,432 362,438 M342,436 C340,428 344,422 350,420" />
      {/* Distant palace */}
      <path className={styles.inkFaint} d="M150,96 L150,80 L170,80 L170,96 M156,80 C156,70 164,70 164,80 M160,70 L160,64 M130,96 L130,74 M190,96 L190,74 M126,74 C128,68 132,68 134,74 M186,74 C188,68 192,68 194,74 M110,96 L210,96" />
      {/* Here be adventures: a curling sea serpent */}
      <path className={styles.inkFaint} d="M280,36 C290,24 300,40 310,30 C320,20 328,36 338,28 M300,96 C306,86 316,86 318,96 C320,106 330,106 334,96 C338,86 348,86 352,96" />
      <text x="324" y="122" className={styles.mapLabel} textAnchor="middle">Here be adventures</text>
      {/* Compass */}
      <g transform="translate(350,512)" className={styles.compass}>
        <circle r="16" />
        <path d="M0,-22 L4,0 L0,22 L-4,0 Z M-22,0 L0,4 L22,0 L0,-4 Z" />
        <text y="-26" textAnchor="middle">N</text>
      </g>

      {/* The route between the places, brighter where she has been */}
      <path d={ROUTE} className={styles.route} />
      <path d={`M${START.x},${START.y} Q60,500 ${places[0].x},${places[0].y}`} className={styles.route} />

      {places.map((p) => (
        <g key={p.id} transform={`translate(${p.x},${p.y - 26})`} className={visited.includes(p.id) ? styles.iconOn : styles.icon}>
          <PlaceIcon icon={p.icon} />
        </g>
      ))}
    </svg>
  );
}

export default function UnwrittenAdventures({ completed, onComplete, reducedMotion }: SceneProps) {
  const [visited, setVisited] = useState<string[]>(completed ? places.map((p) => p.id) : []);
  const [current, setCurrent] = useState<Adventure | null>(null);
  const all = visited.length === places.length;

  useEffect(() => {
    if (all && !completed) {
      const t = window.setTimeout(onComplete, reducedMotion ? 0 : 1200);
      return () => window.clearTimeout(t);
    }
  }, [all, completed, onComplete, reducedMotion]);

  const choose = (p: Adventure) => {
    setCurrent(p);
    setVisited((v) => (v.includes(p.id) ? v : [...v, p.id]));
  };

  const at = current ?? START;

  return (
    <div className={styles.scene}>
      <div className={styles.plate} aria-hidden="true">
        <picture>
          <source media="(max-width: 820px)" srcSet="/images/chapter-ii/unwritten-dawn-sm.webp" />
          <img src="/images/chapter-ii/unwritten-dawn.webp" alt="" decoding="async" />
        </picture>
      </div>

      <PartHeading part={PART} intro={ADVENTURES.intro} compact={visited.length > 0} className={styles.heading} />

      <div className={styles.mapArea}>
        <div className={styles.map} role="group" aria-label={ADVENTURES.mapTitle}>
          <p className={styles.mapTitle}>{ADVENTURES.mapTitle}</p>
          <MapArt visited={visited} />
          {places.map((p) => {
            const on = visited.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                className={`${styles.place} ${on ? styles.placeOn : ""} ${current?.id === p.id ? styles.placeHere : ""}`}
                style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}
                onClick={() => choose(p)}
                aria-label={`${p.name}${on ? ", visited" : ""}`}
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
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.6, delay: reducedMotion ? 0 : 0.5 }}
            >
              <p className={styles.dreamName}>{current.name}</p>
              <p className={styles.dreamText}>{current.dream}</p>
              {all && <p className={styles.dreamAll}>{ADVENTURES.complete}</p>}
            </motion.div>
          ) : (
            <motion.p key="hint" className={styles.hint} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 1 } }} exit={{ opacity: 0, transition: { duration: 0.25 } }}>
              {completed ? ADVENTURES.complete : ADVENTURES.instruction}
            </motion.p>
          )}
        </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
