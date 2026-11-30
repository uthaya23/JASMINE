import { useId } from "react";

interface Props {
  /** Illuminated fraction, 0 (new) to 1 (full). Waxing: lit from the right. */
  phase: number;
  className?: string;
  title?: string;
  /** Simplified rendering for tiny sizes (navigation). */
  simple?: boolean;
}

export function litPath(phase: number): string {
  const k = Math.max(0, Math.min(1, phase));
  if (k >= 0.999) return "M50,0 A50,50 0 1 1 50,100 A50,50 0 1 1 50,0 Z";
  if (k <= 0.001) return "";
  const rx = Math.abs(1 - 2 * k) * 50;
  const sweep = k > 0.5 ? 1 : 0;
  return `M50,0 A50,50 0 0 1 50,100 A${rx.toFixed(2)},50 0 0 ${sweep} 50,0 Z`;
}

/** A moon whose phase follows the story: crescent at the start, full at the end. */
export default function Moon({ phase, className, title, simple = false }: Props) {
  const id = useId().replace(/:/g, "");
  const d = litPath(phase);
  return (
    <svg viewBox="0 0 100 100" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <defs>
        <radialGradient id={`lit${id}`} cx="62%" cy="38%" r="70%">
          <stop offset="0%" stopColor="#fffaf0" />
          <stop offset="55%" stopColor="#f1e6cf" />
          <stop offset="100%" stopColor="#c9bfae" />
        </radialGradient>
        <clipPath id={`clip${id}`}>
          <path d={d} />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="49.5" fill="rgba(170,180,215,0.10)" stroke="rgba(231,194,125,0.28)" strokeWidth={simple ? 4 : 0.6} />
      {d && <path d={d} fill={`url(#lit${id})`} />}
      {!simple && d && (
        <g clipPath={`url(#clip${id})`} fill="#b9ae9c" opacity="0.32">
          <circle cx="66" cy="34" r="7" />
          <circle cx="78" cy="58" r="5" />
          <circle cx="58" cy="70" r="9" />
          <circle cx="40" cy="44" r="6" />
          <circle cx="30" cy="66" r="4" />
          <circle cx="84" cy="40" r="3" />
        </g>
      )}
    </svg>
  );
}
