export const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;
export const clamp = (value: number) => Math.min(Math.max(value, 0), 1);
export const smooth = (value: number) => { const t = clamp(value); return t * t * (3 - 2 * t); };
export const easeOut = (value: number) => 1 - Math.pow(1 - clamp(value), 4);
