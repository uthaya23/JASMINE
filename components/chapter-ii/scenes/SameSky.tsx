"use client";
/* eslint-disable @next/next/no-img-element -- art is pre-optimised WebP in /public/images/chapter-ii, and next.config sets images.unoptimized */

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import { PARTS, SAME_SKY } from "../content";
import ArchWindow from "../stage/ArchWindow";
import { scalePath, useElementSize } from "../stage/geometry";
import Moon from "../stage/Moon";
import PartHeading from "../ui/PartHeading";
import type { SceneProps } from "./types";
import styles from "./sameSky.module.css";

const PART = PARTS[2];

// Star positions within the sky zone (percent). Mine on the left, hers on the right.
const MINE = { x: 22, y: 47 };
const HERS = { x: 78, y: 47 };
const PEAK = { x: 50, y: 36 };

const bez = (t: number, a: number, c: number, b: number) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * c + t * t * b;
const ARC = `M${MINE.x},${MINE.y} Q${PEAK.x},${PEAK.y * 2 - (MINE.y + HERS.y) / 2} ${HERS.x},${HERS.y}`;
const CTRL = { x: PEAK.x, y: PEAK.y * 2 - (MINE.y + HERS.y) / 2 };

type Step = "hers" | "mine" | "flying" | "together";

export default function SameSky({ completed, onComplete, reducedMotion }: SceneProps) {
  const [step, setStep] = useState<Step>(completed ? "together" : "hers");
  const [t, setT] = useState(completed ? 1 : 0);
  const [closingShown, setClosingShown] = useState(completed);
  const closingTimer = useRef<number | null>(null);
  const completeTimer = useRef<number | null>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const { w, h } = useElementSize(skyRef);
  const arc = scalePath(ARC, w / 100, h / 100);

  useEffect(() => () => {
    if (completeTimer.current) window.clearTimeout(completeTimer.current);
    if (closingTimer.current) window.clearTimeout(closingTimer.current);
  }, []);

  const startJourney = () => {
    setStep("flying");
    const finish = () => {
      setStep("together");
      closingTimer.current = window.setTimeout(() => setClosingShown(true), reducedMotion ? 2500 : 4600);
      completeTimer.current = window.setTimeout(() => !completed && onComplete(), reducedMotion ? 400 : 3200);
    };
    if (reducedMotion) {
      setT(1);
      finish();
      return;
    }
    animate(0, 1, { duration: 2.6, ease: [0.45, 0.05, 0.35, 1], onUpdate: setT, onComplete: finish });
  };

  const touchHers = () => step === "hers" && setStep("mine");
  const touchMine = () => step === "mine" && startJourney();

  const together = step === "together";
  const carpet = { x: bez(t, MINE.x, CTRL.x, HERS.x), y: bez(t, MINE.y, CTRL.y, HERS.y) };
  const heading = bez(Math.min(1, t + 0.02), MINE.y, CTRL.y, HERS.y) - carpet.y;

  const instruction = step === "hers" ? SAME_SKY.instructionHers : step === "mine" ? SAME_SKY.instructionMine : null;

  return (
    <div className={styles.scene}>
      <PartHeading part={PART} intro={SAME_SKY.intro} compact={step !== "hers"} className={styles.heading} />

      <div ref={skyRef} className={styles.sky}>
        <motion.div
          className={styles.moon}
          animate={{ scale: together ? 1.08 : 1 }}
          transition={{ duration: 2 }}
        >
          <Moon phase={1} title="The same full moon over both windows" />
        </motion.div>

        <svg className={styles.arc} viewBox={`0 0 ${w || 1} ${h || 1}`} aria-hidden="true">
          <path d={arc} className={styles.arcGhost} />
          <motion.path
            d={arc}
            className={styles.arcLit}
            initial={false}
            animate={{ pathLength: Math.max(0.001, t) }}
            transition={{ duration: 0 }}
          />
        </svg>

        <button
          type="button"
          className={`${styles.star} ${step !== "hers" ? styles.starLit : ""} ${step === "hers" ? styles.starCall : ""}`}
          style={{ left: `${HERS.x}%`, top: `${HERS.y}%` }}
          onClick={touchHers}
          disabled={step !== "hers"}
          aria-label={step === "hers" ? SAME_SKY.instructionHers : "Your star is lit"}
        >
          <span />
        </button>
        <button
          type="button"
          className={`${styles.star} ${step === "flying" || together ? styles.starLit : ""} ${step === "mine" ? styles.starCall : ""}`}
          style={{ left: `${MINE.x}%`, top: `${MINE.y}%` }}
          onClick={touchMine}
          disabled={step !== "mine"}
          aria-label={step === "mine" ? SAME_SKY.instructionMine : step === "hers" ? "My star, not lit yet" : "My star is lit"}
        >
          <span />
        </button>

        {step === "flying" && (
          <span
            className={styles.carpet}
            style={{ left: `${carpet.x}%`, top: `${carpet.y}%`, transform: `translate(-50%,-80%) rotate(${heading * 4}deg)` }}
            aria-hidden="true"
          >
            <svg viewBox="0 0 60 24">
              <path d="M4,14 C14,8 22,18 32,12 C42,6 50,14 56,10 L58,15 C50,19 42,11 32,17 C22,23 14,13 6,19 Z" />
              <circle cx="4" cy="16.5" r="1.4" />
              <circle cx="58" cy="12.5" r="1.4" />
            </svg>
          </span>
        )}

        <div className={styles.words} aria-live="polite">
          <AnimatePresence mode="wait">
            {instruction ? (
              <motion.p key={instruction} className={styles.instruction} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5, delay: 0.3 }}>
                {instruction}
              </motion.p>
            ) : together && !closingShown ? (
              <motion.div key="together" className={styles.after} exit={{ opacity: 0, transition: { duration: 0.6 } }}>
                {SAME_SKY.afterJourney.map((line, i) => (
                  <motion.p key={line} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: reducedMotion ? 0 : i * 1.1 }}>
                    {line}
                  </motion.p>
                ))}
              </motion.div>
            ) : together ? (
              <motion.div key="closing" className={styles.after} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2 }}>
                <p className={styles.closing}>{SAME_SKY.closing}</p>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      <div className={styles.windows}>
        <figure className={styles.side}>
          <ArchWindow className={styles.window} lit={together} label={SAME_SKY.myAlt}>
            <img className={styles.cityPlate} src="/images/chapter-ii/his-city-sm.webp" alt="" decoding="async" />
            <img className={styles.aladdin} src="/images/chapter-ii/his-carpet.webp" alt={SAME_SKY.myAlt} width={480} height={590} decoding="async" />
          </ArchWindow>
          <figcaption>{SAME_SKY.myLabel}</figcaption>
        </figure>

        <div className={styles.between} aria-hidden="true">
          <motion.span className={styles.wall} animate={{ opacity: together ? 0 : 1, scaleY: together ? 0.2 : 1 }} transition={{ duration: 1.6 }} />
          <motion.span className={styles.bridge} initial={false} animate={{ opacity: together ? 1 : 0 }} transition={{ duration: 1.6, delay: 0.4 }} />
        </div>

        <figure className={styles.side}>
          <ArchWindow className={styles.window} lit={together} label={SAME_SKY.herAlt}>
            <img className={styles.herPlate} src="/images/chapter-ii/her-window.webp" alt={SAME_SKY.herAlt} width={735} height={450} decoding="async" />
          </ArchWindow>
          <figcaption>{SAME_SKY.herLabel}</figcaption>
        </figure>
      </div>

    </div>
  );
}
