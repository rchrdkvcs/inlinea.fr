import { mix } from "./math";

export type Color = readonly [red: number, green: number, blue: number];

/** Reads a six-digit hexadecimal colour. */
export const rgb = (hex: string): Color => {
  const channel = (at: number) => parseInt(hex.slice(at, at + 2), 16) / 255;
  return [channel(1), channel(3), channel(5)];
};
/** Reads a colour declared in global.css, so that scenes and styles share one palette. */
export const token = (name: `--${string}`) =>
  rgb(getComputedStyle(document.documentElement).getPropertyValue(name).trim());
export const mixColor = (from: Color, to: Color, amount: number): Color => [
  mix(from[0], to[0], amount),
  mix(from[1], to[1], amount),
  mix(from[2], to[2], amount),
];
