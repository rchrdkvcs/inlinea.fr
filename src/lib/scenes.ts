import type { Block, View } from "./blocks";
import { mixColor, rgb } from "./color";
import { clamp, easeOut, mix, noise, smooth } from "./math";
import { PAGE, PARTS } from "./page-parts";
import { WHITE, type SceneTheme } from "./themes";

export interface Scene {
  view: View;
  blocks: (seconds: number, theme: SceneTheme) => Block[];
}

const appear = (seconds: number, delay: number) => easeOut((seconds - delay) / 1.1);

/** A page in relief: the button keeps rising above everything else. */
const site: Scene = {
  view: { yaw: 0.62, pitch: 0.66, center: [0, 0.6, 0], span: [21.5, 15.5] },
  blocks: (seconds, { base, strong, spark }) => {
    const cell = 0.42;
    const blocks: Block[] = [{ x: 0, z: 0, w: PAGE.columns * cell, d: PAGE.rows * cell, h: 0.3, color: base }];
    const place = (x: number, y: number, width: number, height: number) => ({
      x: (x + width / 2 - PAGE.columns / 2) * cell,
      z: (PAGE.rows / 2 - y - height / 2) * cell,
      w: width * cell,
      d: height * cell,
      y: 0.3,
    });
    PARTS.forEach(([part, x, y, width, height], index) => {
      const grow = appear(seconds, 0.15 + index * 0.07);
      if (part === "image") {
        for (let i = 0; i < 9; i++)
          for (let j = 0; j < 5; j++) {
            const wave = 0.5 + 0.5 * Math.sin(i * 0.75 + j * 0.55 - seconds * 1.1);
            blocks.push({ ...place(x + i * 2, y + j * 2.2, 2, 2.2), h: grow * (0.35 + wave * 1.9), color: base });
          }
        return;
      }
      const height3d = {
        logo: 0.4,
        link: 0.25,
        title: 0.75,
        text: 0.22,
        action: 1.5 + 0.4 * Math.sin(seconds * 1.8),
        card: 0.4,
      }[part];
      const color = part === "action" ? spark : part === "title" || part === "logo" ? strong : base;
      blocks.push({ ...place(x, y, width, height), h: grow * height3d, color });
    });
    return blocks;
  },
};

/** A dashboard whose figures keep moving. The best column takes the accent. */
const app: Scene = {
  view: { yaw: 0.62, pitch: 0.56, center: [0, 1.6, 0], span: [20.5, 14.8] },
  blocks: (seconds, { base, strong, spark }) => {
    const blocks: Block[] = [{ x: 0, z: 0, w: 15, d: 9.6, h: 0.3, color: base }];
    for (let i = 0; i < 5; i++)
      blocks.push({
        x: -6,
        z: 3.6 - i * 1.25,
        w: 1.7,
        d: 0.75,
        h: appear(seconds, 0.1 + i * 0.06) * (i === 1 ? 0.7 : 0.25),
        y: 0.3,
        color: i === 1 ? strong : base,
      });
    const turn = seconds / 2.6;
    const step = Math.floor(turn),
      advance = smooth((turn - step) * 2.4);
    const value = (column: number, at: number) => 0.9 + 4.1 * noise(column + 3, at + 5);
    const heights = Array.from({ length: 7 }, (_, column) =>
      mix(value(column, step), value(column, step + 1), advance),
    );
    const best = Math.max(...heights);
    heights.forEach((height, column) =>
      blocks.push({
        x: -3.4 + column * 1.55,
        z: 1.9,
        w: 1.05,
        d: 1.05,
        h: appear(seconds, 0.2 + column * 0.07) * height,
        y: 0.3,
        color: mixColor(base, strong, smooth(1 - (best - height) * 2.2)),
      }),
    );
    for (let i = 0; i < 3; i++) {
      const x = -2.4 + i * 3.65;
      blocks.push({ x, z: -2.7, w: 3.2, d: 2.4, h: appear(seconds, 0.6 + i * 0.08) * 0.4, y: 0.3, color: base });
      blocks.push({
        x: x - 0.9,
        z: -2.4,
        w: 0.7,
        d: 0.7,
        h:
          appear(seconds, 0.8 + i * 0.08) *
          (0.35 + (i === step % 3 ? 0.55 * Math.sin(Math.PI * clamp(turn - step)) : 0)),
        y: 0.7,
        color: i === step % 3 ? spark : base,
      });
    }
    return blocks;
  },
};

/** Odd parcels go in, identical ones come out. */
const tools: Scene = {
  view: { yaw: 0.6, pitch: 0.6, center: [0, 1, 0], span: [18.5, 13.4] },
  blocks: (seconds, { base, strong, spark }) => {
    const LENGTH = 26,
      GAP = 2.6;
    const blocks: Block[] = [
      { x: 0, z: 0, w: LENGTH + 6, d: 2.5, h: 0.35, color: base },
      { x: 0, z: 2.1, w: 3.6, d: 1, h: 3.7, color: base },
      { x: 0, z: -2.1, w: 3.6, d: 1, h: 3.7, color: base },
      { x: 0, z: 0, w: 3.6, d: 5.2, h: 1, y: 3.7, color: strong },
      { x: 0, z: 0, w: 1.2, d: 1.2, h: 0.35 + 0.2 * Math.sin(seconds * 3.4), y: 4.7, color: spark },
    ];
    const travel = seconds * 1.5;
    for (let i = 0; i < LENGTH / GAP; i++) {
      const lap = Math.floor((i * GAP + travel) / LENGTH);
      const x = ((i * GAP + travel) % LENGTH) - LENGTH / 2;
      const seed = noise(i, lap),
        other = noise(i + 9, lap);
      blocks.push(
        x < 0
          ? {
              x,
              z: (seed - 0.5) * 0.7,
              w: 0.7 + seed * 0.9,
              d: 0.7 + other * 0.8,
              h: 0.5 + noise(i + 4, lap) * 1.6,
              y: 0.35,
              turn: (other - 0.5) * 1.5,
              color: base,
            }
          : { x, z: 0, w: 1.25, d: 1.25, h: 1.25, y: 0.35, color: spark },
      );
    }
    return blocks;
  },
};

/** A line sweeps over a neglected neighbourhood and leaves it in order. */
const redesign: Scene = {
  view: { yaw: 0.6, pitch: 0.7, center: [0, 0.4, 0], span: [21, 15] },
  blocks: (seconds, { base, strong, spark }) => {
    const COLUMNS = 10,
      ROWS = 7,
      GAP = 1.45,
      worn = rgb("#c9c9c7");
    const cycle = (seconds % 11) / 11;
    const sweep = cycle < 0.5 ? smooth((cycle - 0.08) / 0.3) : 1 - smooth((cycle - 0.72) / 0.24);
    const line = mix(-8, 8, sweep);
    const blocks: Block[] = [{ x: line, z: 0, w: 0.14, d: 11.4, h: 1.9, color: strong }];
    for (let i = 0; i < COLUMNS; i++)
      for (let j = 0; j < ROWS; j++) {
        const x = (i - (COLUMNS - 1) / 2) * GAP,
          z = (j - (ROWS - 1) / 2) * GAP;
        const clean = smooth((line - x) / 1.6 + 0.3);
        const a = noise(i, j),
          b = noise(i + 20, j),
          c = noise(i, j + 20);
        const tidy = i === 7 && j === 2 ? 2.6 : j > 3 ? 1.1 : 0.45;
        const color = i === 7 && j === 2 ? spark : j > 3 && i < 5 ? strong : base;
        blocks.push({
          x: x + (a - 0.5) * 0.7 * (1 - clean),
          z: z + (b - 0.5) * 0.7 * (1 - clean),
          turn: (c - 0.5) * 1.7 * (1 - clean),
          w: mix(0.7 + b * 0.5, 1.2, clean),
          d: mix(0.7 + c * 0.5, 1.2, clean),
          h: mix(0.2 + a * a * 2.4, tidy, clean),
          color: mixColor(worn, color, clean),
        });
      }
    return blocks;
  },
};

const GLYPHS = [
  [
    "...........",
    "...#####...",
    "..#######..",
    ".......##..",
    "...######..",
    "..#######..",
    ".##....##..",
    ".##....##..",
    ".##...###..",
    "..#######..",
    "...###.##..",
  ],
  [
    ".#.........",
    ".###.......",
    ".#####.....",
    "..######...",
    "..########.",
    "..#########",
    "...#####...",
    "...###.##..",
    "....##..##.",
    "....#....##",
    "...........",
  ],
  [
    "...........",
    "..##...##..",
    ".####.####.",
    "###########",
    "###########",
    "###########",
    ".#########.",
    "..#######..",
    "...#####...",
    "....###....",
    ".....#.....",
  ],
];
/** One set of tiles, several signs: a letter, a pointer, a heart. */
const design: Scene = {
  view: { yaw: 0.5, pitch: 0.92, center: [0, 0.2, 0], span: [18.6, 14.6] },
  blocks: (seconds, { base, strong, spark }) => {
    const colors = [WHITE, strong, spark];
    const turn = seconds / 3.4,
      step = Math.floor(turn);
    const lit = (glyph: number, i: number, j: number) => (GLYPHS[glyph % 3][j - 1]?.[i - 1] === "#" ? 1 : 0);
    const blocks: Block[] = [];
    for (let i = 0; i < 13; i++)
      for (let j = 0; j < 13; j++) {
        const change = smooth((turn - step) * 3.6 - Math.hypot(i - 6, j - 6) * 0.14);
        const before = step === 0 ? 0 : lit(step - 1, i, j),
          after = lit(step, i, j);
        const up = mix(before, after, change);
        const color = mixColor(colors[(step + 2) % 3], colors[step % 3], before && after ? change : after);
        blocks.push({
          x: i - 6,
          z: 6 - j,
          w: 0.94,
          d: 0.94,
          h: 0.22 + up * 1.35,
          color: mixColor(base, color, smooth(up * 1.6)),
        });
      }
    return blocks;
  },
};

/** Rennes, roughly: streets, the Vilaine crossing the centre, and the studio. */
const city: Scene = {
  view: { yaw: 0.52, pitch: 0.66, center: [0, 0.8, 0], span: [21, 15.5], haze: [9, 15] },
  blocks: (seconds, { base, strong, spark }) => {
    const blocks: Block[] = [];
    for (let i = -17; i <= 17; i++)
      for (let j = -15; j <= 15; j++) {
        const reach = Math.hypot(i, j);
        if (reach > 16) continue;
        const river = Math.abs(j + 2.4 - 2.3 * Math.sin(i * 0.27));
        if (river < 1.05) {
          blocks.push({
            x: i,
            z: j,
            w: 1,
            d: 1,
            h: 0.12 + 0.07 * Math.sin(i * 0.8 + j * 0.5 - seconds * 1.6),
            color: strong,
          });
          continue;
        }
        if (river < 1.7 || (i + 40) % 5 === 0 || (j + 41) % 6 === 0) continue;
        const home = i === 2 && j === 2;
        const facing = i <= 2 && i >= 1 && j <= 1 && j >= 0; // Low in front of the studio, to keep it in view.
        const height = home
          ? 4.6
          : facing
            ? 0.4
            : 0.35 + noise(i, j) * 1.5 + Math.max(0, 1 - reach / 9) * noise(j, i) * 2.2;
        blocks.push({
          x: i,
          z: j,
          w: 0.86,
          d: 0.86,
          h: appear(seconds, 0.1 + reach * 0.05) * (height + 0.12 * Math.sin(seconds * 0.7 + noise(i, j) * 30)),
          color: home ? spark : base,
        });
      }
    return blocks;
  },
};

/** The two bars of the logo above a calm field. Stands in for a project until its picture is ready. */
const mark: Scene = {
  view: { yaw: 0.5, pitch: 0.5, center: [0, 1.7, 0], span: [15, 9.6], haze: [6.5, 12.5] },
  blocks: (seconds, { base, strong }) => {
    const rise = appear(seconds, 0.2);
    const blocks: Block[] = [
      { x: -0.95, z: 0, w: 1.1, d: 1.1, h: 0.3 + 3.9 * rise, color: strong },
      { x: 0.95, z: 0, w: 1.1, d: 1.1, h: 3.9, y: rise * (1.15 + 0.14 * Math.sin(seconds * 1.1)), color: strong },
    ];
    for (let i = -13; i <= 13; i++)
      for (let j = -13; j <= 13; j++) {
        const reach = Math.hypot(i, j);
        if (reach > 13 || (Math.abs(i) < 2 && Math.abs(j) < 1)) continue;
        blocks.push({
          x: i,
          z: j,
          w: 0.9,
          d: 0.9,
          h: 0.12 + 0.34 * (0.5 + 0.5 * Math.sin(reach * 0.95 - seconds * 1.3)) * rise,
          color: base,
        });
      }
    return blocks;
  },
};

export const scenes = { site, app, tools, redesign, design, city, mark } satisfies Record<string, Scene>;
export type SceneName = keyof typeof scenes;
