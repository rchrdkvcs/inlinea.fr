import type { Theme } from "./blocks";
import { rgb, token, type Color } from "./color";

const BLUE = token("--accent");
const SPARK = token("--spark");
const BLACK = token("--night");
export const WHITE = rgb("#ffffff");

export type ThemeName = "blue" | "light" | "dark";
export interface SceneTheme extends Theme {
  /** The ordinary block, the one that stands out, and the one to notice. */
  base: Color;
  strong: Color;
  spark: Color;
}
export const themes: Record<ThemeName, SceneTheme> = {
  blue: {
    background: BLUE,
    edge: WHITE,
    edgeStrength: 0.34,
    light: [0.17, 0.05, -0.06],
    base: BLUE,
    strong: WHITE,
    spark: SPARK,
  },
  light: {
    background: token("--surface"),
    edge: BLACK,
    edgeStrength: 0.2,
    light: [0, -0.06, -0.13],
    base: WHITE,
    strong: BLUE,
    spark: SPARK,
  },
  dark: {
    background: BLACK,
    edge: WHITE,
    edgeStrength: 0.22,
    light: [0.1, 0.02, -0.22],
    base: rgb("#1a1a1f"),
    strong: rgb("#3d55ff"),
    spark: SPARK,
  },
};
