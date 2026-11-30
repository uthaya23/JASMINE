import { PARTS, type PartId } from "../content";
import Moon from "../stage/Moon";
import styles from "./ui.module.css";

interface Props {
  current: number;
  maxReached: number;
  completed: PartId[];
  onSelect: (scene: number) => void;
}

/**
 * Navigation as a row of moons. The moon waxes from crescent to full as the
 * story moves on, and a small star marks each part whose moment was found.
 */
export default function MoonNav({ current, maxReached, completed, onSelect }: Props) {
  return (
    <nav className={styles.moonNav} aria-label="Parts of Chapter II">
      <ol>
        {PARTS.map((p, i) => {
          const scene = i + 1;
          const reachable = scene <= maxReached;
          const isCurrent = scene === current;
          const done = completed.includes(p.id);
          return (
            <li key={p.id}>
              <button
                type="button"
                className={`${styles.moonBtn} ${isCurrent ? styles.moonCurrent : ""}`}
                disabled={!reachable || isCurrent}
                aria-current={isCurrent ? "step" : undefined}
                aria-label={`Part ${p.numeral}: ${p.title}${done ? ", star found" : ""}${isCurrent ? " (current)" : ""}`}
                onClick={() => onSelect(scene)}
              >
                <Moon phase={p.moon} simple className={styles.moonIcon} />
                <span className={`${styles.moonStar} ${done ? styles.moonStarOn : ""}`} aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
