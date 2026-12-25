export const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
export const clamp = (value: number) => Math.min(Math.max(value, 0), 1);
export const smooth = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};
export const easeOut = (value: number) => 1 - Math.pow(1 - clamp(value), 4);
/** Stable pseudo-random number between 0 and 1 for a pair of integers. */
export const noise = (a: number, b = 0) => {
  const n = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453;
  return n - Math.floor(n);
};
