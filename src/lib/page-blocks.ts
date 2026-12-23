import type { Block } from "./blocks";
import { mixColor, rgb, type Color } from "./color";
import { mix, noise, smooth } from "./math";
import { PAGE, PARTS, type Part } from "./page-parts";
import { themes, WHITE } from "./themes";

const theme = themes.dark;
const FLOOR = rgb("#3a3a44");
/** Colour and height of each part in the finished page, and its colour on the plan when it differs. */
const FINISH: Record<Part, { color: Color; height: number; plan?: Color }> = {
  logo: { color: WHITE, height: 0.5 },
  link: { color: theme.base, height: 0.4, plan: theme.strong },
  title: { color: WHITE, height: 0.9 },
  text: { color: rgb("#6b6b75"), height: 0.35, plan: theme.strong },
  action: { color: theme.spark, height: 1.5 },
  image: { color: theme.strong, height: 0.9 },
  card: { color: rgb("#33333b"), height: 0.55, plan: theme.strong },
};
const CELL = 0.4;

const looseColor = (tone: number) => {
  if (tone > 0.95) return theme.spark;
  if (tone > 0.8) return WHITE;
  return tone > 0.4 ? theme.strong : FLOOR;
};

/** One block per cell of the page. */
const cells = Array.from({ length: PAGE.columns * PAGE.rows }, (_, index) => {
  const column = index % PAGE.columns;
  const row = Math.floor(index / PAGE.columns);
  const onEdge = (x: number, y: number, width: number, height: number) =>
    column === x || column === x + width - 1 || row === y || row === y + height - 1;
  const found = PARTS.find(([, x, y, w, h]) => column >= x && column < x + w && row >= y && row < y + h);
  const [part, ...area] = found ?? [];
  const [a, b, c, d, tone] = [1, 2, 3, 4, 5].map((seed) => noise(index + 1, seed * 7));
  // Even spread inside a flattened ball.
  const angle = a * Math.PI * 2;
  const rise = c * 2 - 1;
  const reach = Math.cbrt(b) * 8.6;
  const flat = reach * Math.sqrt(1 - rise * rise);
  return {
    column,
    row,
    part,
    outline: onEdge(0, 0, PAGE.columns, PAGE.rows) || (area.length === 4 && onEdge(...area)),
    x: (column + 0.5 - PAGE.columns / 2) * CELL,
    z: (PAGE.rows / 2 - row - 0.5) * CELL,
    cloud: {
      x: Math.cos(angle) * flat,
      y: rise * reach * 0.58 + 0.5,
      z: Math.sin(angle) * flat,
      size: 0.1 + d * d * d * 0.62,
      spin: (a - 0.5) * 1.4,
    },
    loose: looseColor(tone),
    delay: noise(index, 5) * 0.4,
  };
});
type Cell = (typeof cells)[number];
type Shape = Required<Block>;

const flatBlock = ({ x, z }: Cell, size: number, h: number, color: Color): Shape => ({
  x,
  z,
  y: 0,
  w: size,
  d: size,
  h,
  turn: 0,
  color,
});

/** The project at each step: a loose idea, a grid, a plan, a finished page. */
const stages: ((cell: Cell, seconds: number) => Shape)[] = [
  ({ cloud, loose, delay }, seconds) => ({
    x: cloud.x,
    z: cloud.z,
    y: cloud.y + Math.sin(seconds * 0.6 + delay * 30) * 0.35,
    w: cloud.size,
    d: cloud.size,
    h: cloud.size,
    turn: cloud.spin * seconds,
    color: loose,
  }),
  (cell) => {
    const major = cell.column % 6 === 3 && cell.row % 6 === 0;
    return flatBlock(cell, CELL * 0.62, major ? 0.7 : 0.1, major ? WHITE : FLOOR);
  },
  (cell) => {
    if (!cell.outline) return flatBlock(cell, CELL * 0.2, 0.04, FLOOR);
    const finish = cell.part && FINISH[cell.part];
    return flatBlock(cell, CELL * 0.94, 0.34, finish ? (finish.plan ?? finish.color) : rgb("#55555f"));
  },
  (cell, seconds) => {
    if (!cell.part) return flatBlock(cell, CELL, 0.12, theme.base);
    const { height, color } = FINISH[cell.part];
    let wave = 0;
    if (cell.part === "image") wave = 0.75 * Math.sin(cell.column * 0.42 + cell.row * 0.5 - seconds * 1.4);
    if (cell.part === "action") wave = 0.2 * Math.sin(seconds * 2);
    return flatBlock(cell, CELL, height + wave + 0.12, color);
  },
];

/** The blocks at `progress`, from 0 to 3: whole numbers are the stages, the rest are moves between two of them. */
export function buildPage(progress: number, seconds: number): Block[] {
  const from = Math.min(Math.floor(progress), stages.length - 2);
  const advance = progress - from;
  return cells.map((cell) => {
    const t = smooth(advance * 1.4 - cell.delay);
    if (t === 0) return stages[from](cell, seconds);
    const b = stages[from + 1](cell, seconds);
    if (t === 1) return b;
    const a = stages[from](cell, seconds);
    return {
      x: mix(a.x, b.x, t),
      z: mix(a.z, b.z, t),
      y: mix(a.y, b.y, t) + Math.sin(t * Math.PI) * 0.6,
      w: mix(a.w, b.w, t),
      d: mix(a.d, b.d, t),
      h: mix(a.h, b.h, t),
      turn: mix(a.turn % (Math.PI / 2), b.turn, t),
      color: mixColor(a.color, b.color, t),
    };
  });
}
