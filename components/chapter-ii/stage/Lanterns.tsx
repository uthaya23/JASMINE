import { memo, type CSSProperties } from "react";
import styles from "./stage.module.css";

interface Props {
  count?: number;
  /** Seed so each scene gets its own arrangement. */
  seed?: number;
  className?: string;
}

/** Sky lanterns drifting upward. Pure CSS animation, paused under reduced motion. */
function Lanterns({ count = 9, seed = 1, className }: Props) {
  const items = Array.from({ length: count }, (_, i) => {
    const r = (k: number) => {
      const x = Math.sin((i + 1) * 12.9898 + seed * 78.233 + k * 37.719) * 43758.5453;
      return Math.round((x - Math.floor(x)) * 1000) / 1000;
    };
    const duration = Math.round(22 + r(1) * 18);
    return {
      left: Math.round(2 + ((i + r(0)) / count) * 94),
      size: Math.round(7 + r(2) * 9),
      duration,
      delay: -Math.round(r(3) * duration),
      sway: Math.round(8 + r(4) * 16),
      blur: r(5) < 0.25 ? 1.2 : 0,
    };
  });
  return (
    <div className={`${styles.lanterns} ${className ?? ""}`} aria-hidden="true">
      {items.map((l, i) => (
        <span
          key={i}
          className={styles.lantern}
          style={
            {
              left: `${l.left}%`,
              width: l.size,
              height: l.size * 1.3,
              animationDuration: `${l.duration}s, ${l.duration / 5}s`,
              animationDelay: `${l.delay}s, ${l.delay}s`,
              filter: l.blur ? `blur(${l.blur}px)` : undefined,
              "--sway": `${l.sway}px`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export default memo(Lanterns);
