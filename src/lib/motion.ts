/** What may move on the page, and when: every animation goes through this module. */
const PAUSED = "motion-paused"; // Also read by the styles of HeroDemo and MotionToggle.
const CHANGE = "inlinea:motion";
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

export const isPaused = () => document.documentElement.classList.contains(PAUSED);
export const prefersStill = () => reduced.matches;
export function setPaused(paused: boolean) {
  document.documentElement.classList.toggle(PAUSED, paused);
  document.dispatchEvent(new Event(CHANGE));
}
export function onMotionChange(listener: () => void) {
  document.addEventListener(CHANGE, listener);
  reduced.addEventListener("change", listener);
}

/**
 * Tells when `host` may be animated: on screen, in a visible tab, and with a visitor who has
 * neither paused the page nor asked for reduced motion.
 */
export function watchActivity(
  host: Element,
  onChange: (active: boolean, onScreen: boolean) => void,
  options?: IntersectionObserverInit,
) {
  let onScreen = false;
  const update = () => onChange(onScreen && !isPaused() && !prefersStill() && !document.hidden, onScreen);
  new IntersectionObserver((entries) => {
    onScreen = entries[entries.length - 1].isIntersecting;
    update();
  }, options).observe(host);
  onMotionChange(update);
  document.addEventListener("visibilitychange", update);
  addEventListener("pageshow", update);
}

interface LoopOptions {
  fps?: number;
  /** When the entrance is over, in seconds: a scene that may not move is shown from there. */
  settled?: number;
}

/**
 * Animates a canvas while its host is active.
 * `frame` receives the elapsed seconds, and whether the animation is running or drawn as a still.
 */
export function createLoop(
  host: Element,
  frame: (seconds: number, running: boolean) => void,
  { fps = 60, settled = 0 }: LoopOptions = {},
) {
  let running = false;
  let onScreen = false;
  let painted = false;
  let handle = 0;
  let seconds = 0;
  let previous = 0;

  const paint = () => {
    painted = true;
    frame(seconds, running);
  };
  const tick = (now: number) => {
    // The 2 ms margin keeps a 60 Hz screen from skipping every other frame.
    if (now - previous >= 1000 / fps - 2) {
      seconds += Math.min((now - previous) / 1000, 0.05);
      previous = now;
      paint();
    }
    handle = requestAnimationFrame(tick);
  };

  watchActivity(host, (active, visible) => {
    cancelAnimationFrame(handle);
    running = active;
    onScreen = visible;
    if (running) {
      previous = performance.now();
      handle = requestAnimationFrame(tick);
    } else if (onScreen) {
      seconds = Math.max(seconds, settled);
      paint();
    }
  });

  return {
    /** Paints again after a resize, which clears the canvas. */
    redraw: () => {
      if (painted) paint();
    },
    /** Paints one frame of a scene that is on screen but not running. */
    still: () => {
      if (onScreen && !running) paint();
    },
  };
}
