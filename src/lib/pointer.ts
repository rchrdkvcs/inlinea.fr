let pointer = 0;
if (matchMedia("(hover: hover) and (pointer: fine)").matches)
  addEventListener("pointermove", (event) => (pointer = event.clientX / innerWidth - 0.5), { passive: true });

/** Follows the pointer across the window, from -0.5 to 0.5, catching up a little on each call. */
export function createLean(speed = 0.05) {
  let lean = 0;
  return () => (lean += (pointer - lean) * speed);
}
