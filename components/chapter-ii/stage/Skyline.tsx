import { memo } from "react";

/**
 * A distant palace city drawn as layered silhouettes, so it can sit under any
 * sky colour. Shapes are generated from a few architectural primitives.
 */

const BASE = 220;

const dome = (cx: number, w: number, h: number, y = BASE) => {
  const l = cx - w / 2;
  const r = cx + w / 2;
  return [
    `M${l},${y}`,
    `C${cx - w * 0.66},${y - h * 0.55} ${cx - w * 0.12},${y - h * 0.72} ${cx},${y - h}`,
    `C${cx + w * 0.12},${y - h * 0.72} ${cx + w * 0.66},${y - h * 0.55} ${r},${y}`,
    "Z",
    `M${cx - 0.8},${y - h} L${cx},${y - h - h * 0.22} L${cx + 0.8},${y - h} Z`,
  ].join(" ");
};

const rect = (x: number, y: number, w: number, h: number) => `M${x},${y + h} L${x},${y} L${x + w},${y} L${x + w},${y + h} Z`;
const tower = (x: number, w: number, h: number) => rect(x, BASE - h, w, h);

const minaret = (cx: number, h: number, w = 7) =>
  [
    tower(cx - w / 2, w, h),
    rect(cx - w * 0.85, BASE - h * 0.72, w * 1.7, 3), // balcony ring
    dome(cx, w * 1.5, w * 2.2, BASE - h),
  ].join(" ");

const FAR = [
  tower(0, 1200, 26),
  dome(120, 60, 52, BASE - 26),
  minaret(70, 96, 5),
  dome(330, 46, 40, BASE - 26),
  minaret(410, 120, 5),
  dome(820, 54, 46, BASE - 26),
  minaret(900, 104, 5),
  dome(1080, 64, 58, BASE - 26),
  minaret(1150, 90, 5),
].join(" ");

const NEAR = [
  tower(470, 260, 62),
  dome(600, 150, 128, BASE - 62),
  dome(512, 56, 56, BASE - 62),
  dome(688, 56, 56, BASE - 62),
  minaret(462, 168),
  minaret(738, 168),
  tower(180, 140, 40),
  dome(250, 70, 62, BASE - 40),
  minaret(176, 120, 6),
  tower(880, 150, 44),
  dome(955, 76, 70, BASE - 44),
  minaret(1030, 128, 6),
  tower(0, 1200, 14),
].join(" ");

const WINDOWS: [number, number][] = [
  [520, 178], [548, 178], [576, 178], [624, 178], [652, 178], [680, 178],
  [200, 196], [230, 196], [270, 196], [300, 196], [900, 190], [930, 190], [980, 190], [1010, 190],
  [598, 196], [462, 112], [738, 112],
];

function Skyline({ className, glow = 1 }: { className?: string; glow?: number }) {
  return (
    <svg className={className} viewBox="0 0 1200 220" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="c2-sky-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a2b63" />
          <stop offset="1" stopColor="#1d1840" />
        </linearGradient>
        <linearGradient id="c2-sky-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#141233" />
          <stop offset="1" stopColor="#070818" />
        </linearGradient>
      </defs>
      <path d={FAR} fill="url(#c2-sky-far)" opacity="0.85" />
      <path d={NEAR} fill="url(#c2-sky-near)" />
      <g fill="#f3c97a" opacity={0.85 * glow}>
        {WINDOWS.map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="4" height="7" rx="2" />
        ))}
      </g>
    </svg>
  );
}

export default memo(Skyline);
