"use client";
/* eslint-disable @next/next/no-img-element -- art is pre-optimised WebP in /public/images/chapter-ii, and next.config sets images.unoptimized */

import { useEffect, useLayoutEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FIRST_DAY, PARTS } from "../content";
import ArchWindow from "../stage/ArchWindow";
import { scalePath, useElementSize } from "../stage/geometry";
import PartHeading from "../ui/PartHeading";
import type { SceneProps } from "./types";
import styles from "./ourFirstDay.module.css";

const PART = PARTS[0];

// Two threads rise from opposite corners, cross as they draw nearer, and meet beneath the window.
const THREAD_A = "M10,160 C2,128 44,126 32,100 C20,74 64,70 44,48 C34,36 56,22 50,0";
const THREAD_B = "M90,160 C98,128 56,126 68,100 C80,74 36,70 56,48 C66,36 44,22 50,0";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function buzz() {
  try {
    navigator.vibrate?.(8);
  } catch {
    /* Not supported. */
  }
}

export default function OurFirstDay({ completed, onComplete, reducedMotion }: SceneProps) {
  const [value, setValue] = useState(completed ? 100 : 0);
  const [heads, setHeads] = useState<{ a: [number, number]; b: [number, number] } | null>(null);
  const pathA = useRef<SVGPathElement>(null);
  const pathB = useRef<SVGPathElement>(null);
  const lastStage = useRef(-1);
  const threadsRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; on: "field" | "track" } | null>(null);

  // The threads only ever move closer together, never apart.
  const advanceTo = (v: number) => setValue((prev) => Math.min(100, Math.max(prev, v)));
  const fromTrackX = (x: number) => {
    // Measure against the golden line itself, so the lantern lands right under the finger.
    const r = (trackRef.current?.querySelector("input") ?? trackRef.current)?.getBoundingClientRect();
    if (r && r.width > 0) advanceTo(((x - r.left) / r.width) * 100);
  };
  const onDown = (on: "field" | "track") => (e: PointerEvent<HTMLDivElement>) => {
    drag.current = { x: e.clientX, y: e.clientY, on };
    e.currentTarget.setPointerCapture?.(e.pointerId);
    if (on === "track") fromTrackX(e.clientX);
  };
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    if (d.on === "track") {
      fromTrackX(e.clientX);
      return;
    }
    // On the threads, any drag pulls them together: up, across, wherever a finger naturally goes.
    const dist = Math.hypot(e.clientX - d.x, e.clientY - d.y);
    d.x = e.clientX;
    d.y = e.clientY;
    const span = Math.max(260, (fieldRef.current?.clientHeight ?? 300) * 1.3);
    setValue((prev) => Math.min(100, prev + (dist / span) * 100));
  };
  const onUp = () => {
    drag.current = null;
  };
  const { w, h } = useElementSize(threadsRef);
  const dA = useMemo(() => scalePath(THREAD_A, w / 100, h / 160), [w, h]);
  const dB = useMemo(() => scalePath(THREAD_B, w / 100, h / 160), [w, h]);

  const p = value / 100;
  const done = p >= 0.97;
  const stage = useMemo(() => {
    let s = -1;
    FIRST_DAY.milestones.forEach((m, i) => {
      if (p >= m.at) s = i;
    });
    return s;
  }, [p]);

  useEffect(() => {
    if (stage > lastStage.current) buzz();
    lastStage.current = stage;
  }, [stage]);

  useEffect(() => {
    if (done && !completed) onComplete();
  }, [done, completed, onComplete]);

  // Track the glowing tips of both threads.
  useIsoLayoutEffect(() => {
    const a = pathA.current;
    const b = pathB.current;
    if (!a || !b) return;
    const at = (el: SVGPathElement): [number, number] => {
      const len = el.getTotalLength();
      const pt = el.getPointAtLength(len * Math.max(0.001, p));
      return [pt.x, pt.y];
    };
    setHeads({ a: at(a), b: at(b) });
  }, [p, dA, dB]);

  const message = done ? null : stage >= 0 ? FIRST_DAY.milestones[stage].text : null;

  return (
    <div className={styles.scene}>
      <PartHeading part={PART} intro={FIRST_DAY.intro} compact={value > 4} className={styles.heading} />

      <div ref={fieldRef} className={styles.field} onPointerDown={onDown("field")} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <motion.div
          className={styles.windowWrap}
          animate={{ opacity: done ? 1 : 0.25 + p * 0.45, scale: done ? 1 : 0.94 + p * 0.04 }}
          transition={{ duration: done ? 1.4 : 0.3, ease: "easeOut" }}
        >
          <ArchWindow className={styles.window} lit={done} label={FIRST_DAY.windowAlt}>
            <img src="/images/chapter-ii/couple-close.webp" alt={FIRST_DAY.windowAlt} width={720} height={664} decoding="async" />
            <div className={styles.windowVeil} style={{ opacity: done ? 0 : 0.7 - p * 0.4 }} />
          </ArchWindow>
          <AnimatePresence>
            {done && !reducedMotion && (
              <motion.span
                className={styles.burst}
                initial={{ opacity: 0.9, scale: 0.3 }}
                animate={{ opacity: 0, scale: 2.4 }}
                transition={{ duration: 1.6, ease: "easeOut" }}
                aria-hidden="true"
              />
            )}
          </AnimatePresence>
        </motion.div>

        <div ref={threadsRef} className={styles.threads} aria-hidden="true">
          <svg viewBox={`0 0 ${w || 1} ${h || 1}`}>
            <path d={dA} className={styles.threadGhost} />
            <path d={dB} className={styles.threadGhost} />
            <motion.path
              ref={pathA}
              d={dA}
              className={styles.thread}
              initial={false}
              animate={{ pathLength: Math.max(0.001, p) }}
              transition={{ duration: 0.15 }}
            />
            <motion.path
              ref={pathB}
              d={dB}
              className={`${styles.thread} ${styles.threadRose}`}
              initial={false}
              animate={{ pathLength: Math.max(0.001, p) }}
              transition={{ duration: 0.15 }}
            />
          </svg>
          {heads && w > 0 && !done && (
            <>
              <span className={styles.head} style={{ left: heads.a[0], top: heads.a[1] }} />
              <span className={`${styles.head} ${styles.headRose}`} style={{ left: heads.b[0], top: heads.b[1] }} />
            </>
          )}
          {/* Once the two worlds have met, the labels step aside for the date. */}
          <span className={styles.labelYou} data-hidden={done}>{FIRST_DAY.labelYours}</span>
          <span className={styles.labelMe} data-hidden={done}>{FIRST_DAY.labelMine}</span>
        </div>
      </div>

      <div className={styles.side}>
      <div className={styles.words} aria-live="polite">
        <div className={styles.stack}>
        <AnimatePresence initial={false}>
          {done ? (
            <motion.div
              key="date"
              className={styles.dateBlock}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3 }}
            >
              <p className={styles.date}>
                <span>{FIRST_DAY.date.day}</span>
                <i aria-hidden="true" />
                <span>{FIRST_DAY.date.month}</span>
              </p>
              <p className={styles.closing}>{FIRST_DAY.closing}</p>
            </motion.div>
          ) : message ? (
            <motion.p
              key={message}
              className={styles.milestone}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.6 }}
            >
              {message}
            </motion.p>
          ) : (
            <motion.p key="hint" className={styles.hint} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 1.2 } }} exit={{ opacity: 0, transition: { duration: 0.25 } }}>
              {FIRST_DAY.instruction}
            </motion.p>
          )}
        </AnimatePresence>
        </div>
      </div>

      <div ref={trackRef} className={styles.pull} data-done={done} onPointerDown={onDown("track")} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp}>
        <input
          type="range"
          min={0}
          max={100}
          step="any"
          value={value}
          onChange={(e) => advanceTo(Number(e.target.value))}
          aria-label={FIRST_DAY.instruction}
          aria-valuetext={done ? "The threads have met: 24 August" : message ?? "Two separate threads"}
          style={{ ["--p" as string]: `${value}%` }}
        />
      </div>
      </div>
    </div>
  );
}
