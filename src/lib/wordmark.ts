/**
 * "inlinea" as outlines whose straight stems can be lengthened without distorting the curves.
 * Taken from Bricolage Grotesque Bold, 1000 units per em, baseline at y = 0, upwards negative.
 * Heights marked with ^ move up when the letter stretches; the others stay on the ground.
 */
const I = "M39 0L39 ^-525L183 ^-525L183 0Z";
const DOT =
  "M110 ^-570Q68 ^-570 46 ^-588Q24 ^-606 24 ^-639Q24 ^-673 46 ^-691Q68 ^-709 110 ^-709Q152 ^-709 174.5 ^-691Q197 ^-673 197 ^-639Q197 ^-606 174.5 ^-588Q152 ^-570 110 ^-570Z";
const N =
  "M39 0L39 ^-285L38 ^-525L162 ^-525L158 ^-303L167 ^-303Q173 ^-383 193.5 ^-435Q214 ^-487 251.5 ^-513Q289 ^-539 347 ^-539Q433 ^-539 476 ^-480.5Q519 ^-422 519 ^-304L519 0L375 0L375 ^-288Q375 ^-351 356.5 ^-382Q338 ^-413 297 ^-413Q262 ^-413 236.5 ^-389Q211 ^-365 197 ^-313Q183 ^-261 183 ^-176L183 0Z";
const L = "M39 0L39 ^-695L183 ^-695L183 0Z";
const E =
  "M285 14Q214 14 164.5 -7Q115 -28 84 -65Q53 -102 39 -150Q25 -198 25 -253L25 ^-253Q25 ^-310 39.5 ^-361.5Q54 ^-413 84 ^-453Q114 ^-493 162 ^-516Q210 ^-539 275 ^-539Q340 ^-539 387 ^-516.5Q434 ^-494 462.5 ^-454Q491 ^-414 500.5 ^-360.5Q510 ^-307 501 ^-243L164 ^-237L164 -260Q164 -175 194.5 -135Q225 -95 286 -95Q314 -95 332.5 -102.5Q351 -110 362.5 -123.5Q374 -137 378.5 -155Q383 -173 382 -194L514 -186Q516 -151 505.5 -115.5Q495 -80 468.5 -51Q442 -22 396.5 -4Q351 14 285 14ZM169 ^-319L374 ^-323Q374 ^-339 367 ^-356Q358 ^-389 335.5 ^-406.5Q313 ^-424 275 ^-424Q235 ^-424 210.5 ^-403.5Q186 ^-383 175 ^-346Q171 ^-333 169 ^-319Z";
const A =
  "M176 14Q135 14 99.5 -.5Q64 -15 41.5 -46Q19 -77 19 -129Q19 -177 37.5 -207.5Q56 -238 88 -256Q120 -274 158 -284Q196 -294 235 -301Q288 -311 314.5 -316.5Q341 -322 350 -330.5Q359 -339 359 -354L359 ^-354Q359 ^-388 335 ^-405.5Q311 ^-423 272 ^-423Q249 ^-423 225 ^-414.5Q201 ^-406 185.5 ^-384Q170 ^-362 170 ^-323L170 -323L41 -334L41 ^-334Q41 ^-394 61.5 ^-433.5Q82 ^-473 117 ^-496Q152 ^-519 194 ^-529Q236 ^-539 277 ^-539Q351 ^-539 400.5 ^-511.5Q450 ^-484 475 ^-431Q500 ^-378 500 ^-301L500 -206Q500 -172 500 -137.5Q500 -103 500.5 -68.5Q501 -34 501 0L374 0Q375 -38 376 -77Q377 -116 377 -158L371 -158Q366 -111 340 -72Q314 -33 272 -9.5Q230 14 176 14ZM232 -93Q252 -93 274.5 -101.5Q297 -110 316 -127.5Q335 -145 347 -173.5Q359 -202 359 -243L360 -266L386 -271Q378 -257 357.5 -249Q337 -241 312 -236.5Q287 -232 261 -227Q235 -222 213 -214Q191 -206 177.5 -191.5Q164 -177 164 -152Q164 -124 183 -108.5Q202 -93 232 -93Z";

const TRACKING = -30;
/** Advance width and outlines of each letter, in order, with a little more room after the e. A dot is a separate shape, to bounce on its own. */
const letters: [advance: number, ...shapes: string[]][] = [
  [222, I, DOT],
  [553, N],
  [222, L],
  [222, I, DOT],
  [553, N],
  [548, E],
  [533, A],
];

/** Height of the word above the baseline, and its horizontal extent. */
export const WORD = { height: 709, left: 24, width: 0 };
export const glyphs: { x: number; center: number; outline: string; dot: boolean }[] = [];
let x = 0;
for (const [advance, ...shapes] of letters) {
  shapes.forEach((outline, index) => glyphs.push({ x, center: x + advance / 2, outline, dot: index > 0 }));
  x += advance + TRACKING;
}
WORD.width = x - TRACKING - 32 - WORD.left;

/** Path data with the stems lengthened by `stretch` units. */
export const draw = (outline: string, stretch = 0) =>
  outline
    .split("^")
    .map((part, index) => (index ? part.replace(/^-?[\d.]+/, (y) => (Number(y) - stretch).toFixed(1)) : part))
    .join("");
