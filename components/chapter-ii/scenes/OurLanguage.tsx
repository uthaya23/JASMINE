"use client";
/* eslint-disable @next/next/no-img-element -- art is pre-optimised WebP in /public/images/chapter-ii, and next.config sets images.unoptimized */

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { OUR_LANGUAGE, PARTS } from "../content";
import PartHeading from "../ui/PartHeading";
import type { SceneProps } from "./types";
import styles from "./ourLanguage.module.css";

const PART = PARTS[1];
const LETTERS = OUR_LANGUAGE.letters;

/**
 * Three sealed letters, one for each message she actually sent.
 * Opening one unfolds her words exactly as she wrote them, with a line from him beneath.
 */
export default function OurLanguage({ completed, onComplete, reducedMotion }: SceneProps) {
  const [opened, setOpened] = useState<string[]>(completed ? LETTERS.map((l) => l.id) : []);
  const [current, setCurrent] = useState<string | null>(null);
  const all = opened.length === LETTERS.length;

  useEffect(() => {
    if (all && !completed) {
      const t = window.setTimeout(onComplete, reducedMotion ? 0 : 2200);
      return () => window.clearTimeout(t);
    }
  }, [all, completed, onComplete, reducedMotion]);

  const open = (id: string) => {
    setCurrent(id);
    setOpened((o) => (o.includes(id) ? o : [...o, id]));
  };

  const letter = LETTERS.find((l) => l.id === current) ?? null;

  return (
    <div className={styles.scene}>
      <div className={styles.plate} aria-hidden="true">
        <picture>
          <source media="(max-width: 820px)" srcSet="/images/chapter-ii/golden-dusk-sm.webp" />
          <img src="/images/chapter-ii/golden-dusk.webp" alt="" decoding="async" />
        </picture>
      </div>
      <div className={styles.plateShade} aria-hidden="true" />

      <img className={styles.pair} src="/images/chapter-ii/playful-pair.webp" alt={OUR_LANGUAGE.pairAlt} width={600} height={428} decoding="async" />

      <PartHeading part={PART} intro={OUR_LANGUAGE.intro} compact={opened.length > 0} className={styles.heading} />

      <div className={styles.letters} role="group" aria-label="Three letters">
        {LETTERS.map((l, i) => {
          const isOpen = opened.includes(l.id);
          return (
            <motion.button
              key={l.id}
              type="button"
              className={`${styles.envelope} ${isOpen ? styles.envelopeOpen : ""} ${current === l.id ? styles.envelopeCurrent : ""}`}
              onClick={() => open(l.id)}
              aria-pressed={current === l.id}
              aria-label={isOpen ? `“${l.words}”` : OUR_LANGUAGE.sealAria(i + 1)}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: reducedMotion ? 0 : 0.5 + i * 0.15 }}
            >
              <span className={styles.flap} aria-hidden="true" />
              <span className={styles.seal} aria-hidden="true" />
            </motion.button>
          );
        })}
      </div>

      <div className={styles.reading} aria-live="polite">
        <div className={styles.stack}>
          <AnimatePresence initial={false}>
            {letter ? (
              <motion.figure
                key={letter.id}
                className={styles.note}
                initial={reducedMotion ? { opacity: 0 } : { opacity: 0, rotateX: 50, y: -14 }}
                animate={{ opacity: 1, rotateX: 0, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.25 } }}
                transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <figcaption className={styles.noteLabel}>{letter.label}</figcaption>
                <blockquote className={styles.words}>
                  <p>&ldquo;{letter.words}&rdquo;</p>
                </blockquote>
                <p className={styles.reflection}>{letter.reflection}</p>
              </motion.figure>
            ) : (
              <motion.p
                key="hint"
                className={styles.hint}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { delay: 1.2 } }}
                exit={{ opacity: 0, transition: { duration: 0.25 } }}
              >
                {OUR_LANGUAGE.instruction}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
        <AnimatePresence>
          {all && OUR_LANGUAGE.closing && (
            <motion.p
              className={styles.closing}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: reducedMotion ? 0 : 1 }}
            >
              {OUR_LANGUAGE.closing}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
