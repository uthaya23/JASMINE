"use client";
/* eslint-disable @next/next/no-img-element -- art is pre-optimised WebP in /public/images/chapter-ii, and next.config sets images.unoptimized */

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion } from "framer-motion";
import { PARTS, TWO_WORLDS } from "../content";
import ArchWindow from "../stage/ArchWindow";
import Moon from "../stage/Moon";
import { scalePath, useElementSize } from "../stage/geometry";
import PartHeading from "../ui/PartHeading";
import type { SceneProps } from "./types";
import styles from "./twoWorlds.module.css";

const PART = PARTS[2];
const { stars } = TWO_WORLDS;

// Positions in the sky zone (percent). My world on the left, hers on the right,
// and the language I'm learning for her at the top of the arc between them.
const MINE = { x: 20, y: 30 };
const YOURS = { x: 80, y: 30 };
const BETWEEN = { x: 50, y: 10 };
const CTRL = { x: 50, y: BETWEEN.y * 2 - (MINE.y + YOURS.y) / 2 };
const ARC = `M${MINE.x},${MINE.y} Q${CTRL.x},${CTRL.y} ${YOURS.x},${YOURS.y}`;
const bez = (t: number, a: number, c: number, b: number) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * c + t * t * b;

type Step = "mine" | "yours" | "pause" | "flying" | "together";

export default function TwoWorlds({ completed, onComplete, reducedMotion }: SceneProps) {
  const [step, setStep] = useState<Step>(completed ? "together" : "mine");
  const [t, setT] = useState(completed ? 1 : 0);
  const [closingShown, setClosingShown] = useState(completed);
  const timers = useRef<number[]>([]);
  const skyRef = useRef<HTMLDivElement>(null);
  const { w, h } = useElementSize(skyRef);
  const arc = scalePath(ARC, w / 100, h / 100);

  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);
  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));

  const journey = () => {
    setStep("flying");
    const finish = () => {
      setStep("together");
      later(() => setClosingShown(true), reducedMotion ? 2500 : 5200);
      later(() => !completed && onComplete(), reducedMotion ? 2600 : 6000);
    };
    if (reducedMotion) {
      setT(1);
      finish();
      return;
    }
    animate(0, 1, { duration: 2.8, ease: [0.45, 0.05, 0.35, 1], onUpdate: setT, onComplete: finish });
  };

  const touchMine = () => step === "mine" && setStep("yours");
  const touchYours = () => {
    if (step !== "yours") return;
    setStep("pause");
    later(journey, reducedMotion ? 1200 : 2400);
  };

  const mineLit = step !== "mine";
  const yoursLit = step === "pause" || step === "flying" || step === "together";
  const betweenLit = t > 0.5;
  const carpet = { x: bez(t, MINE.x, CTRL.x, YOURS.x), y: bez(t, MINE.y, CTRL.y, YOURS.y) };
  const tilt = bez(Math.min(1, t + 0.02), MINE.y, CTRL.y, YOURS.y) - carpet.y;

  const text: { key: string; kind: string; body: string; sub?: string } | null =
    step === "mine"
      ? { key: "i1", kind: "instruction", body: TWO_WORLDS.instructionMine }
      : step === "yours"
        ? { key: "i2", kind: "line", body: TWO_WORLDS.afterMine, sub: TWO_WORLDS.instructionYours }
        : step === "pause"
          ? { key: "p", kind: "line", body: TWO_WORLDS.afterYours }
          : closingShown
            ? { key: "c", kind: "closing", body: TWO_WORLDS.closing }
            : step === "together" || step === "flying"
              ? { key: "j", kind: "line", body: TWO_WORLDS.journey }
              : null;

  return (
    <div className={styles.scene}>
      <PartHeading part={PART} intro={TWO_WORLDS.intro} compact={step !== "mine"} className={styles.heading} />

      <div ref={skyRef} className={styles.sky}>
        <div className={styles.moon}>
          <Moon phase={PART.moon} />
        </div>

        <svg className={styles.arc} viewBox={`0 0 ${w || 1} ${h || 1}`} aria-hidden="true">
          <path d={arc} className={styles.arcGhost} />
          <motion.path d={arc} className={styles.arcLit} initial={false} animate={{ pathLength: Math.max(0.001, t) }} transition={{ duration: 0 }} />
        </svg>

        <LanguageStar
          pos={MINE}
          lit={mineLit}
          calling={step === "mine"}
          script={stars.mine.script}
          name={stars.mine.name}
          onTouch={touchMine}
          label={step === "mine" ? TWO_WORLDS.instructionMine : `${stars.mine.name}, my world`}
        />
        <LanguageStar
          pos={YOURS}
          lit={yoursLit}
          calling={step === "yours"}
          script={stars.yours.script}
          name={stars.yours.name}
          onTouch={touchYours}
          label={step === "yours" ? TWO_WORLDS.instructionYours : yoursLit ? `${stars.yours.name}, your world` : "Your star, not lit yet"}
        />
        <LanguageStar
          pos={BETWEEN}
          lit={betweenLit}
          calling={false}
          script={stars.between.script}
          name={stars.between.name}
          note={TWO_WORLDS.learningLabel}
          label={`${stars.between.name}, ${TWO_WORLDS.learningLabel}`}
        />

        {step === "flying" && (
          <span
            className={styles.carpet}
            style={{ left: `${carpet.x}%`, top: `${carpet.y}%`, transform: `translate(-50%,-80%) rotate(${tilt * 4}deg)` }}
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
            {text && (
              <motion.div
                key={text.key}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.4 } }}
                transition={{ duration: 0.9 }}
              >
                <p className={text.kind === "instruction" ? styles.instruction : text.kind === "closing" ? styles.closing : styles.line}>{text.body}</p>
                {text.sub && <p className={styles.instruction}>{text.sub}</p>}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className={styles.windows}>
        <figure className={styles.side}>
          <ArchWindow className={styles.window} lit={step === "together"} label={TWO_WORLDS.myAlt}>
            <img className={styles.cityPlate} src="/images/chapter-ii/his-city-sm.webp" alt="" decoding="async" />
            <img className={styles.aladdin} src="/images/chapter-ii/his-carpet.webp" alt={TWO_WORLDS.myAlt} width={480} height={590} decoding="async" />
          </ArchWindow>
          <figcaption>{TWO_WORLDS.myLabel}</figcaption>
        </figure>

        <div className={styles.between} aria-hidden="true">
          <motion.span className={styles.wall} animate={{ opacity: step === "together" ? 0 : 1, scaleY: step === "together" ? 0.2 : 1 }} transition={{ duration: 1.6 }} />
          <motion.span className={styles.bridge} initial={false} animate={{ opacity: step === "together" ? 1 : 0 }} transition={{ duration: 1.6, delay: 0.4 }} />
        </div>

        <figure className={styles.side}>
          <ArchWindow className={styles.window} lit={step === "together"} label={TWO_WORLDS.yourAlt}>
            <img className={styles.herPlate} src="/images/chapter-ii/her-window.webp" alt={TWO_WORLDS.yourAlt} width={735} height={450} decoding="async" />
          </ArchWindow>
          <figcaption>{TWO_WORLDS.yourLabel}</figcaption>
        </figure>
      </div>
    </div>
  );
}

interface StarProps {
  pos: { x: number; y: number };
  lit: boolean;
  calling: boolean;
  script: string;
  name: string;
  note?: string;
  label: string;
  onTouch?: () => void;
}

/** A star that reveals the name of a language, written in its own script, once it is lit. */
function LanguageStar({ pos, lit, calling, script, name, note, label, onTouch }: StarProps) {
  const style = { left: `${pos.x}%`, top: `${pos.y}%` };
  const word = (
    <AnimatePresence>
      {lit && (
        <motion.span className={styles.word} initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }} aria-hidden="true">
          <span className={styles.script} lang={name === "Tamil" ? "ta" : name === "Odia" ? "or" : "hi"}>
            {script}
          </span>
          <span className={styles.wordName}>{name}</span>
          {note && <span className={styles.wordNote}>{note}</span>}
        </motion.span>
      )}
    </AnimatePresence>
  );
  if (!onTouch) {
    return (
      <span className={`${styles.star} ${styles.starStatic} ${lit ? styles.starLit : styles.starHidden}`} style={style} role="img" aria-label={lit ? label : undefined} aria-hidden={!lit}>
        <span className={styles.point} />
        {word}
      </span>
    );
  }
  return (
    <button
      type="button"
      className={`${styles.star} ${lit ? styles.starLit : ""} ${calling ? styles.starCall : ""}`}
      style={style}
      onClick={onTouch}
      disabled={!calling}
      aria-label={label}
    >
      <span className={styles.point} />
      {word}
    </button>
  );
}
