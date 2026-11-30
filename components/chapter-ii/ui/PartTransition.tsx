import { useRef } from "react";
import { motion } from "framer-motion";
import { scalePath, useElementSize } from "../stage/geometry";
import type { PartMeta } from "../content";
import styles from "./ui.module.css";

interface Props {
  part: PartMeta;
  reducedMotion: boolean;
  songTitle?: string;
}

/**
 * Between parts, the magic carpet sweeps across the sky trailing stardust,
 * while the next part's title is revealed. The scene swaps underneath the veil.
 */
const TRAIL = "M-10,46 C14,40 30,26 52,24 C72,22 88,14 115,6";

export default function PartTransition({ part, reducedMotion, songTitle }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const { w, h } = useElementSize(ref);
  return (
    <motion.div
      ref={ref}
      className={styles.transition}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reducedMotion ? 0.2 : 0.55, ease: "easeInOut" }}
      aria-live="polite"
    >
      {!reducedMotion && (
        <>
          <motion.svg
            className={styles.trail}
            viewBox={`0 0 ${w || 1} ${h || 1}`}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="c2-trail" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#f6dfae" stopOpacity="0" />
                <stop offset="0.7" stopColor="#f6dfae" stopOpacity="0.55" />
                <stop offset="1" stopColor="#fff6e2" stopOpacity="0.95" />
              </linearGradient>
            </defs>
            <motion.path
              d={scalePath(TRAIL, w / 100, h / 100)}
              fill="none"
              stroke="url(#c2-trail)"
              strokeWidth="2"
              initial={{ pathLength: 0, opacity: 1 }}
              animate={{ pathLength: 1, opacity: [1, 1, 0] }}
              transition={{ duration: 1.9, ease: [0.45, 0.05, 0.3, 1], opacity: { times: [0, 0.75, 1], duration: 2.2 } }}
            />
          </motion.svg>
          <motion.img
            src="/images/chapter-ii/carpet-couple-sm.webp"
            alt=""
            className={styles.carpet}
            initial={{ left: "-20%", top: "48%", x: "-50%", y: "-50%", rotate: -8, scale: 0.8 }}
            animate={{ left: "120%", top: "4%", x: "-50%", y: "-50%", rotate: -14, scale: 1.05 }}
            transition={{ duration: 1.9, ease: [0.45, 0.05, 0.3, 1] }}
          />
        </>
      )}
      <motion.div
        className={styles.transitionCard}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: reducedMotion ? 0 : 0.45 }}
      >
        <p className={styles.transitionNum}>Part {part.numeral}</p>
        <p className={styles.transitionTitle}>{part.title}</p>
        <p className={styles.transitionWhisper}>{part.whisper}</p>
        {songTitle && (
          <p className={styles.transitionSong}>
            <span aria-hidden="true">&#9834;</span> {songTitle}
          </p>
        )}
      </motion.div>
    </motion.div>
  );
}
