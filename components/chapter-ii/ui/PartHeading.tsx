import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { PartMeta } from "../content";
import styles from "./ui.module.css";

interface Props {
  part: PartMeta;
  intro?: string;
  className?: string;
  /** Collapse the intro line once the interaction is under way (saves space on phones). */
  compact?: boolean;
}

export default function PartHeading({ part, intro, className, compact = false }: Props) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  // A new part has begun: move focus here so keyboard and screen-reader users land in the scene.
  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, []);
  return (
    <div className={`${styles.heading} ${className ?? ""}`}>
      <motion.p
        className={styles.headingEyebrow}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
      >
        <span aria-hidden="true" className={styles.headingRule} />
        Part {part.numeral}
        <span aria-hidden="true" className={styles.headingRule} />
      </motion.p>
      <motion.h2
        ref={titleRef}
        id={`c2-${part.id}-title`}
        tabIndex={-1}
        className={styles.headingTitle}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.25 }}
      >
        {part.title}
      </motion.h2>
      {intro && (
        <motion.p
          className={styles.headingIntro}
          initial={{ opacity: 0 }}
          animate={{ opacity: compact ? 0 : 1, height: compact ? 0 : "auto" }}
          transition={{ duration: 0.9, delay: compact ? 0 : 0.6 }}
          aria-hidden={compact}
        >
          {intro}
        </motion.p>
      )}
    </div>
  );
}
