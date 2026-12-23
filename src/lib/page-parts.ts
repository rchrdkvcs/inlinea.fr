/** The web page built from blocks in the illustrations, on a grid of 40 × 25 cells from its top left corner. */
export const PAGE = { columns: 40, rows: 25 };
export type Part = "logo" | "link" | "title" | "text" | "action" | "image" | "card";
export const PARTS: [part: Part, x: number, y: number, width: number, height: number][] = [
  ["logo", 2, 1, 4, 1],
  ["link", 25, 1, 3, 1],
  ["link", 30, 1, 3, 1],
  ["link", 35, 1, 3, 1],
  ["title", 2, 5, 15, 2],
  ["title", 2, 8, 11, 2],
  ["text", 2, 11, 12, 1],
  ["action", 2, 14, 7, 2],
  ["image", 20, 5, 18, 11],
  ["card", 2, 19, 11, 4],
  ["card", 15, 19, 10, 4],
  ["card", 27, 19, 11, 4],
];
