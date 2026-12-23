/**
 * Runs a canvas animation only while it is on screen, the tab is visible, and the visitor
 * has neither paused the page nor asked for reduced motion.
 * `frame` receives the elapsed seconds and whether the animation is running.
 * The returned function draws a single still frame when it is not.
 */
export function createLoop(host: Element, frame: (seconds: number, running: boolean) => void, fps = 60) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = false;
  let running = false;
  let handle = 0;
  let seconds = 0;
  let previous = 0;

  const tick = (now: number) => {
    // The 2 ms margin keeps a 60 Hz screen from skipping every other frame.
    if (now - previous >= 1000 / fps - 2) {
      seconds += Math.min((now - previous) / 1000, 0.05);
      previous = now;
      frame(seconds, true);
    }
    handle = requestAnimationFrame(tick);
  };
  const still = () => { if (!running) frame(seconds, false); };
  const sync = () => {
    cancelAnimationFrame(handle);
    const paused = document.documentElement.classList.contains("motion-paused");
    running = visible && !paused && !reduce.matches && !document.hidden;
    if (!running) return;
    previous = performance.now();
    handle = requestAnimationFrame(tick);
  };

  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(host);
  reduce.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  document.addEventListener("inlinea:motion", sync);
  addEventListener("pageshow", sync);
  return still;
}
