"use client";
/* eslint-disable @next/next/no-img-element -- art is pre-optimised WebP in /public/images/chapter-ii, and next.config sets images.unoptimized */

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LITTLE_WORLD, PARTS } from "../content";
import PartHeading from "../ui/PartHeading";
import type { SceneProps } from "./types";
import styles from "./littleWorld.module.css";

const PART = PARTS[1];
const RUB_PER_WISH = 260; // px of rubbing per released wish
const TOTAL = LITTLE_WORLD.things.length;

export default function LittleWorld({ completed, onComplete, reducedMotion }: SceneProps) {
  const [released, setReleased] = useState(completed ? TOTAL + 1 : 0);
  const [rub, setRub] = useState(0);
  const [wispKey, setWispKey] = useState(0);
  const drag = useRef<{ x: number; y: number; moved: number } | null>(null);
  const rubRef = useRef(0);

  const allOut = released > TOTAL;
  const current = released === 0 ? null : allOut ? LITTLE_WORLD.hidden : LITTLE_WORLD.things[released - 1];

  useEffect(() => {
    if (allOut && !completed) onComplete();
  }, [allOut, completed, onComplete]);

  const release = () => {
    if (allOut) return;
    setReleased((r) => r + 1);
    setWispKey((k) => k + 1);
    setRub(0);
    rubRef.current = 0;
    try {
      navigator.vibrate?.(12);
    } catch {
      /* Not supported. */
    }
  };

  const onDown = (e: PointerEvent<HTMLButtonElement>) => {
    drag.current = { x: e.clientX, y: e.clientY, moved: 0 };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || allOut) return;
    const dist = Math.hypot(e.clientX - d.x, e.clientY - d.y);
    d.x = e.clientX;
    d.y = e.clientY;
    d.moved += dist;
    rubRef.current += dist;
    if (rubRef.current >= RUB_PER_WISH) {
      rubRef.current = 0;
      release();
    } else {
      setRub(rubRef.current);
    }
  };
  const onUp = () => {
    // A quick tap (no real rubbing) is handled by onClick, which also covers keyboards.
    window.setTimeout(() => (drag.current = null), 0);
  };
  const onClick = () => {
    if (drag.current && drag.current.moved > 12) return;
    release();
  };

  const charge = Math.min(1, rub / RUB_PER_WISH);

  return (
    <div className={styles.scene}>
      <div className={styles.plate} aria-hidden="true">
        <picture>
          <source media="(max-width: 820px)" srcSet="/images/chapter-ii/golden-dusk-sm.webp" />
          <img src="/images/chapter-ii/golden-dusk.webp" alt="" decoding="async" />
        </picture>
      </div>
      <div className={styles.plateShade} aria-hidden="true" />

      <img className={styles.pair} src="/images/chapter-ii/playful-pair.webp" alt={LITTLE_WORLD.pairAlt} width={600} height={428} decoding="async" />

      <PartHeading part={PART} intro={LITTLE_WORLD.intro} compact={released > 0} className={styles.heading} />

      <div className={styles.message} aria-live="polite">
        <div className={styles.stack}>
        <AnimatePresence initial={false}>
          {current ? (
            <motion.div
              key={released}
              className={allOut ? styles.hidden : styles.thing}
              initial={{ opacity: 0, y: 18, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -14, filter: "blur(4px)" }}
              transition={{ duration: 0.9, ease: "easeOut" }}
            >
              {!allOut && <span className={styles.count}>{released} of {TOTAL}</span>}
              <p>{current}</p>
            </motion.div>
          ) : (
            <motion.p key="hint" className={styles.hint} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 1 } }} exit={{ opacity: 0, transition: { duration: 0.25 } }}>
              {LITTLE_WORLD.instruction}
            </motion.p>
          )}
        </AnimatePresence>
        </div>
      </div>

      <div className={styles.lampZone}>
        <div className={styles.orbs} aria-hidden="true">
          {LITTLE_WORLD.things.map((_, i) => (
            <span key={i} className={i < released ? styles.orbOn : undefined} />
          ))}
        </div>

        <AnimatePresence>
          {wispKey > 0 && !reducedMotion && (
            <motion.svg
              key={wispKey}
              className={`${styles.wisp} ${allOut ? styles.wispGenie : ""}`}
              viewBox="0 0 120 200"
              aria-hidden="true"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 2.4, delay: 0.6 }}
            >
              <motion.path
                d="M100,196 C80,170 30,170 46,138 C60,110 100,116 82,82 C66,52 22,62 36,28 C42,14 56,8 64,2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
              />
            </motion.svg>
          )}
        </AnimatePresence>

        <button
          type="button"
          className={`${styles.lamp} ${allOut ? styles.lampDone : ""}`}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          onClick={onClick}
          aria-label={allOut ? "The lamp has given every wish" : `${LITTLE_WORLD.instructionButton}. ${released} of ${TOTAL} little things released`}
          style={{ ["--charge" as string]: charge }}
        >
          <span className={styles.lampGlow} aria-hidden="true" />
          <svg viewBox="0 0 200 110" aria-hidden="true">
            <defs>
              <linearGradient id="c2-lamp" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fbe6b4" />
                <stop offset="0.45" stopColor="#e2b569" />
                <stop offset="1" stopColor="#9a6a2c" />
              </linearGradient>
              <linearGradient id="c2-lamp-shine" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                <stop offset="0.5" stopColor="#fff" stopOpacity="0.55" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M44,74 C18,74 16,48 34,48 C42,48 46,56 48,64" fill="none" stroke="url(#c2-lamp)" strokeWidth="5" strokeLinecap="round" />
            <path
              d="M42,80 C40,62 78,52 110,56 C132,58 152,50 172,38 C180,34 192,32 196,36 C190,40 182,46 172,58 C160,72 140,84 110,88 C80,92 44,94 42,80 Z"
              fill="url(#c2-lamp)"
            />
            <path d="M68,60 C70,44 100,42 104,58 Z" fill="url(#c2-lamp)" />
            <circle cx="86" cy="42" r="4.5" fill="#f6dfae" />
            <path d="M74,92 L80,100 L104,100 L110,92 Z" fill="#a8783a" />
            <ellipse cx="92" cy="102" rx="28" ry="5" fill="#8a5f2a" />
            <path d="M60,70 C80,64 110,64 140,66" stroke="url(#c2-lamp-shine)" strokeWidth="3" fill="none" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}
