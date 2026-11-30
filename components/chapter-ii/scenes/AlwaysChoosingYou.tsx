"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FINALE, PARTS } from "../content";
import Skyline from "../stage/Skyline";
import Lanterns from "../stage/Lanterns";
import PartHeading from "../ui/PartHeading";
import type { SceneProps } from "./types";
import styles from "./finale.module.css";

const PART = PARTS[5];
type Step = "sky" | "flower" | "letter" | "next";

// A five-petalled jasmine: one star at the heart, one at each petal tip.
const C = { x: 50, y: 52 };
const R = 36;
const TIPS = Array.from({ length: 5 }, (_, k) => {
  const a = ((-90 + k * 72) * Math.PI) / 180;
  return { x: C.x + R * Math.cos(a), y: C.y + R * Math.sin(a) };
});
const petal = (k: number) => {
  const a = (-90 + k * 72) * (Math.PI / 180);
  const s = (24 * Math.PI) / 180;
  const r = R * 0.78;
  const l = { x: C.x + r * Math.cos(a - s), y: C.y + r * Math.sin(a - s) };
  const rr = { x: C.x + r * Math.cos(a + s), y: C.y + r * Math.sin(a + s) };
  const t = TIPS[k];
  return `M${C.x},${C.y} Q${l.x.toFixed(2)},${l.y.toFixed(2)} ${t.x.toFixed(2)},${t.y.toFixed(2)} Q${rr.x.toFixed(2)},${rr.y.toFixed(2)} ${C.x},${C.y}`;
};
// Stars in the order of the parts: tips for I–V, the heart for VI.
const FLOWER_STARS = [...TIPS, C];

export default function AlwaysChoosingYou({ completed, onComplete, onRestart, reducedMotion }: SceneProps) {
  const [step, setStep] = useState<Step>(completed ? "flower" : "sky");
  const [sealBroken, setSealBroken] = useState(false);
  const [line, setLine] = useState("");
  const [sent, setSent] = useState<"idle" | "shared" | "copied" | "failed">("idle");
  const letterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (step !== "sky") return;
    const t = window.setTimeout(() => setStep("flower"), reducedMotion ? 300 : 2600);
    return () => window.clearTimeout(t);
  }, [step, reducedMotion]);

  useEffect(() => {
    if (step === "letter" && sealBroken) letterRef.current?.focus({ preventScroll: true });
  }, [step, sealBroken]);

  const openLetter = () => {
    setStep("letter");
    window.setTimeout(() => setSealBroken(true), reducedMotion ? 0 : 650);
  };

  const turnPage = () => {
    setStep("next");
    if (!completed) onComplete();
  };

  const send = async () => {
    const text = `${FINALE.nextChapter}\n\n“${line.trim()}”`;
    if (navigator.share) {
      try {
        await navigator.share({ title: FINALE.shareTitle, text });
        setSent("shared");
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      setSent("copied");
    } catch {
      setSent("failed");
    }
  };

  const flowerVisible = step !== "sky";
  const dim = step === "letter" || step === "next";

  return (
    <div className={styles.scene}>
      <Lanterns count={14} seed={6} className={styles.lanterns} />
      <div className={styles.skyline}>
        <Skyline className={styles.skylineSvg} glow={1.2} />
      </div>

      <motion.div className={styles.world} animate={{ opacity: step === "next" ? 0.12 : dim ? 0.28 : 1, filter: dim ? "blur(3px)" : "blur(0px)" }} transition={{ duration: 1.2 }}>
        <PartHeading part={PART} intro={FINALE.intro} compact={step !== "sky"} className={styles.heading} />

        <div className={styles.flower} aria-hidden={!flowerVisible}>
          <svg viewBox="0 0 100 100" className={styles.flowerSvg} role="img" aria-label="Six stars joined into the shape of a jasmine flower">
            {TIPS.map((_, k) => (
              <motion.path
                key={`p${k}`}
                d={petal(k)}
                className={styles.petal}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={flowerVisible ? { pathLength: 1, opacity: 1 } : {}}
                transition={{ duration: 1.6, delay: reducedMotion ? 0 : 1.4 + k * 0.25, ease: "easeInOut" }}
              />
            ))}
            {FLOWER_STARS.map((s, i) => (
              <motion.g
                key={`s${i}`}
                initial={{ opacity: 0, y: -40 }}
                animate={flowerVisible ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 1.1, delay: reducedMotion ? 0 : i * 0.18, ease: [0.2, 0.7, 0.2, 1] }}
              >
                <circle cx={s.x} cy={s.y} r={i === 5 ? 2.4 : 1.7} className={styles.flowerStar} />
                <text x={s.x} y={s.y + (i === 0 ? -4.5 : 6.5)} className={styles.flowerNum} textAnchor="middle">
                  {PARTS[i].numeral}
                </text>
              </motion.g>
            ))}
          </svg>
        </div>

        <motion.img
          src="/images/chapter-ii/carpet-couple.webp"
          alt="Aladdin and Jasmine together on the magic carpet, beneath the stars"
          className={styles.carpet}
          width={736}
          height={736}
          decoding="async"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, delay: 0.3 }}
        />

        <div className={styles.caption} aria-live="polite">
          <AnimatePresence mode="wait">
            {step === "flower" && (
              <motion.div key="flower" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1, delay: reducedMotion ? 0 : 2.6 }}>
                <p className={styles.constellation}>{FINALE.constellation}</p>
                <button type="button" className={styles.seal} onClick={openLetter}>
                  <span className={styles.wax} aria-hidden="true">
                    <svg viewBox="0 0 40 40">
                      <path d="M27,12 A10,10 0 1 0 27,28 A8,8 0 1 1 27,12 Z" />
                    </svg>
                  </span>
                  {FINALE.sealHint}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* The letter */}
      <AnimatePresence>
        {step === "letter" && (
          <motion.div className={styles.letterVeil} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
            <div className={styles.letterStage}>
              <motion.div
                className={styles.paper}
                initial={reducedMotion ? { opacity: 0 } : { rotateX: 70, scaleY: 0.32, opacity: 0, y: 60 }}
                animate={sealBroken ? { rotateX: 0, scaleY: 1, opacity: 1, y: 0 } : { rotateX: 70, scaleY: 0.32, opacity: 1, y: 60 }}
                transition={{ duration: reducedMotion ? 0.3 : 1.4, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <div className={styles.fold} aria-hidden="true" />
                <div className={`${styles.fold} ${styles.fold2}`} aria-hidden="true" />
                <div
                  ref={letterRef}
                  className={styles.letterBody}
                  tabIndex={-1}
                  role="document"
                  aria-label="A letter from Aladdin"
                >
                  <p className={styles.greeting}>{FINALE.letter.greeting}</p>
                  {FINALE.letter.paragraphs.map((para, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={sealBroken ? { opacity: 1 } : {}}
                      transition={{ duration: 1, delay: reducedMotion ? 0 : 1 + i * 0.35 }}
                    >
                      {para}
                    </motion.p>
                  ))}
                  <p className={styles.signoff}>{FINALE.letter.signoff}</p>
                  <p className={styles.signature}>{FINALE.letter.signature}</p>
                  <button type="button" className={styles.turn} onClick={turnPage}>
                    {FINALE.turnPage} <span aria-hidden="true">&#10230;</span>
                  </button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chapter III, unwritten */}
      <AnimatePresence>
        {step === "next" && (
          <motion.div
            className={styles.next}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.3 }}
          >
            <p className={styles.nextEyebrow}>
              <span aria-hidden="true" />
              {FINALE.nextChapter}
              <span aria-hidden="true" />
            </p>
            <h3 className={styles.nextTitle} tabIndex={-1}>
              {FINALE.invitation}
            </h3>

            <label className={styles.firstLine}>
              <span>{FINALE.firstLinePrompt}</span>
              <textarea
                value={line}
                onChange={(e) => {
                  setLine(e.target.value);
                  setSent("idle");
                }}
                placeholder={FINALE.firstLinePlaceholder}
                rows={3}
                maxLength={400}
              />
            </label>
            <button type="button" className={styles.send} onClick={send} disabled={!line.trim()}>
              {FINALE.send}
            </button>
            <p className={styles.sendNote} role="status">
              {sent === "copied" && FINALE.copied}
              {sent === "shared" && "Sent. He will read it soon."}
              {sent === "failed" && "Couldn't copy automatically. Select the words above and send them to him."}
            </p>

            <div className={styles.endLinks}>
              <button type="button" onClick={onRestart}>
                {FINALE.replay}
              </button>
              <span aria-hidden="true">&#10022;</span>
              <a href="/">{FINALE.backToOne}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
