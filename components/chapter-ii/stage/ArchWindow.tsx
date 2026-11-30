import type { CSSProperties, ReactNode } from "react";
import styles from "./stage.module.css";

/**
 * The recurring visual device of Chapter II: the story is seen through
 * palace windows. A Moorish ogee arch masks the artwork and a fine gold
 * frame is drawn on top with non-scaling strokes, so it stays crisp at any size.
 */

const ARCH = "M0,140 L0,54 C0,30 22,16 38,9 C44,6 48,3 50,0 C52,3 56,6 62,9 C78,16 100,30 100,54 L100,140 Z";
const INNER = "M5,140 L5,56 C5,35 25,22 40,15 C45,12 48,9 50,6.5 C52,9 55,12 60,15 C75,22 95,35 95,56 L95,140";

const maskSvg = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 140' preserveAspectRatio='none'><path d='${ARCH}' fill='black'/></svg>`,
)}")`;

interface Props {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  lit?: boolean;
  label?: string;
}

export default function ArchWindow({ children, className, style, lit = true, label }: Props) {
  return (
    <figure className={`${styles.arch} ${lit ? styles.archLit : ""} ${className ?? ""}`} style={style} aria-label={label}>
      <div className={styles.archInner} style={{ WebkitMaskImage: maskSvg, maskImage: maskSvg }}>
        {children}
      </div>
      <svg className={styles.archFrame} viewBox="0 0 100 140" preserveAspectRatio="none" aria-hidden="true">
        <path d={ARCH} vectorEffect="non-scaling-stroke" />
        <path d={INNER} vectorEffect="non-scaling-stroke" className={styles.archFrameInner} />
      </svg>
      <span className={styles.archFinial} aria-hidden="true" />
    </figure>
  );
}
